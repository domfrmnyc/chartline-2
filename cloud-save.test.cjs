const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(__dirname + '/cloud-save.js', 'utf8');
const empty = () => [null, null, null, null];
const career = name => ({ meta: {}, artist: { name } });

function setup(initial) {
  const data = new Map(), elements = new Map();
  const storage = {
    getItem: key => data.has(key) ? data.get(key) : null,
    setItem: (key, value) => data.set(key, value)
  };
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      hidden: false, textContent: '', handlers: {},
      addEventListener(type, fn) { this.handlers[type] = fn; }
    });
    return elements.get(id);
  };
  let slots = initial;
  const document = {
    getElementById: element,
    addEventListener(type, fn) { if (type === 'DOMContentLoaded') fn(); }
  };
  const window = {
    loadAllSlots: () => structuredClone(slots),
    replaceCareerLibrary: next => { slots = structuredClone(next); },
    addEventListener() {}
  };
  vm.runInNewContext(source, {
    window, document, localStorage: storage, TextEncoder, confirm: () => true,
    setTimeout: () => 1, clearTimeout() {}
  });
  return { cloud: window.ChartlineCloud, element, get: () => slots,
    set: next => { slots = next; window.ChartlineCloud.localChanged(); } };
}
function store(slots, revision = 0) {
  return {
    slots, revision,
    async read() { return { slots: structuredClone(this.slots), revision: this.revision }; },
    async write(expected, next) {
      if (expected !== this.revision) throw Object.assign(Error(), { code: 'chartline-conflict' });
      this.slots = structuredClone(next);
      return ++this.revision;
    }
  };
}
test('initial differences require an explicit choice', async () => {
  const app = setup([career('Local'), null, null, null]);
  const cloud = store(empty());
  await app.cloud.connect(cloud, 'player');
  assert.equal(app.element('cloudSaveChoices').hidden, false);
  assert.equal(cloud.revision, 0);
  await app.element('cloudUseLocal').handlers.click();
  assert.equal(cloud.slots[0].artist.name, 'Local');
});
test('changes upload and stale revisions do not overwrite the cloud', async () => {
  const app = setup(empty()), cloud = store(empty());
  await app.cloud.connect(cloud, 'player');
  app.set([career('First'), null, null, null]);
  await app.cloud.flush();
  assert.equal(cloud.slots[0].artist.name, 'First');
  cloud.revision++;
  app.set([career('Second'), null, null, null]);
  await app.cloud.flush();
  assert.equal(cloud.slots[0].artist.name, 'First');
  assert.match(app.element('cloudSaveStatus').textContent, /another device/);
});
test('cloud copy loads only after confirmation', async () => {
  const app = setup(empty()), cloud = store([career('Remote'), null, null, null], 2);
  await app.cloud.connect(cloud, 'player');
  assert.equal(app.get()[0], null);
  app.element('cloudUseRemote').handlers.click();
  assert.equal(app.get()[0].artist.name, 'Remote');
});
test('Firestore adapter round trips slots and rejects a stale revision', async () => {
  const app = setup(empty());
  const docs = new Map();
  const sdk = {
    doc: (_db, ...path) => path.join('/'),
    async runTransaction(_db, callback) {
      const pending = [];
      const tx = {
        async get(ref) {
          const data = docs.get(ref);
          return { exists: () => data !== undefined, data: () => data };
        },
        set: (ref, data) => pending.push(() => docs.set(ref, structuredClone(data))),
        delete: ref => pending.push(() => docs.delete(ref))
      };
      const result = await callback(tx);
      pending.forEach(commit => commit());
      return result;
    }
  };
  const cloud = app.cloud.firestoreStore({}, 'player', sdk);
  const initial = await cloud.read();
  assert.equal(initial.revision, 0);
  const next = [career('Saved'), null, null, null];
  assert.equal(await cloud.write(0, next, initial.slots), 1);
  const saved = await cloud.read();
  assert.equal(saved.slots[0].artist.name, 'Saved');
  await assert.rejects(cloud.write(0, empty(), next), /Cloud copy changed/);
  assert.equal((await cloud.read()).slots[0].artist.name, 'Saved');
  assert.equal(await cloud.write(1, empty(), saved.slots), 2);
  assert.equal((await cloud.read()).slots[0], null);
});

function memoryFirestore() {
  const docs = new Map();
  const sdk = {
    doc: (_db, ...path) => path.join('/'),
    async runTransaction(_db, callback) {
      const pending = [];
      const tx = {
        async get(ref) {
          const data = docs.get(ref);
          return { exists: () => data !== undefined, data: () => data };
        },
        set: (ref, data) => pending.push(() => docs.set(ref, structuredClone(data))),
        delete: ref => pending.push(() => docs.delete(ref))
      };
      const result = await callback(tx);
      pending.forEach(commit => commit());
      return result;
    }
  };
  return { docs, sdk };
}
test('large careers round trip in pieces and remove old pieces when shrunk', async () => {
  const app = setup(empty());
  const { docs, sdk } = memoryFirestore();
  const cloud = app.cloud.firestoreStore({}, 'player', sdk);
  const large = career('Large');
  large.cover = 'x'.repeat(179999) + '🎵'.repeat(240000) + 'a'.repeat(800000);
  const next = [large, null, null, null];
  const initial = await cloud.read();
  await cloud.write(initial.revision, next, initial.slots);
  const saved = await cloud.read();
  assert.equal(saved.slots[0].cover, large.cover);
  const pieces = [...docs.entries()].filter(([key]) => key.includes('_part_'));
  assert.ok(pieces.length > 1);
  for (const [, piece] of pieces) {
    assert.ok(Buffer.byteLength(piece.json, 'utf8') < 900000);
    assert.equal(Buffer.from(piece.json, 'utf8').toString('utf8'), piece.json);
  }
  await cloud.write(saved.revision, [career('Small'), null, null, null], saved.slots);
  assert.equal((await cloud.read()).slots[0].artist.name, 'Small');
  assert.equal([...docs.keys()].filter(key => key.includes('_part_')).length, 0);
});
test('oversized libraries are rejected without changing the cloud copy', async () => {
  const app = setup(empty());
  const { sdk } = memoryFirestore();
  const cloud = app.cloud.firestoreStore({}, 'player', sdk);
  const initial = await cloud.read();
  const large = career('Too large');
  large.cover = 'x'.repeat(5000001);
  await assert.rejects(cloud.write(0, [large, null, null, null], initial.slots),
    error => error.code === 'chartline-library-too-large');
  assert.equal((await cloud.read()).revision, 0);
});
