const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const game = __dirname;
const html = fs.readFileSync(path.join(game, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script(?: type="module")? src="([^"]+\.js)"/g)]
  .map(match => match[1])
  .filter(name => !['cloud-save.js', 'firebase-config.js', 'firebase-connection.js'].includes(name));
const values = {
  ncName: 'Test Artist', ncFandom: 'Listeners', ncPhoto: '', ncGenre: 'Pop',
  ncYear: '2027', ncOrigin: 'underground', ncDiff: 'Realistic'
};
const elements = new Map(), storage = new Map();
function element(id = '') {
  if (elements.has(id)) return elements.get(id);
  const el = {
    id, value: values[id] || '', hidden: false, innerHTML: '', textContent: '',
    dataset: {}, children: [],
    style: { setProperty() {}, removeProperty() {} },
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {}, removeEventListener() {}, setAttribute() {}, removeAttribute() {},
    appendChild() {}, append() {}, remove() {}, focus() {}, click() {},
    querySelector() { return null; }, querySelectorAll() { return []; }
  };
  elements.set(id, el);
  return el;
}
const document = {
  body: element('body'), head: element('head'), documentElement: element('html'),
  getElementById: element, createElement: () => element('created'),
  querySelector: () => null, querySelectorAll: () => [],
  addEventListener() {}, removeEventListener() {}
};
const math = Object.create(Math);
math.random = () => 0.5;
const sandbox = {
  document, Math: math, Date, console,
  localStorage: {
    getItem: k => storage.has(k) ? storage.get(k) : null,
    setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k)
  },
  setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1, clearInterval() {},
  requestAnimationFrame() {}, addEventListener() {}, removeEventListener() {},
  navigator: { userAgent: 'test' }, location: { href: 'http://localhost/' },
  alert() {}, confirm: () => true, prompt: () => null,
  CSS: { escape: s => s }, TextEncoder, structuredClone
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
const context = vm.createContext(sandbox);
for (const script of scripts) {
  try { vm.runInContext(fs.readFileSync(path.join(game, script), 'utf8'), context, { filename: script }); }
  catch (error) { throw new Error('Loading ' + script + ': ' + error.stack); }
}
vm.runInContext(`
  enterShell = () => {};
  closeModal = () => {};
  renderAll = () => {};
  openWeeklyRecapModal = () => {};
  showToast = () => {};
  createCareer(0);
`, context, { filename: 'create-test-career.js' });
const before = vm.runInContext('({ date: state.meta.date, week: state.meta.week })', context);
vm.runInContext('quickAdvance()', context, { filename: 'click-week.js' });
const after = vm.runInContext('({ date: state.meta.date, week: state.meta.week })', context);
assert.ok(new Date(after.date) > new Date(before.date), 'date should advance');
assert.equal(after.week, before.week + 1, 'week should advance once');
console.log({ before, after });
// Older saves can have a partially populated weekly accumulator.
vm.runInContext(`
  saveCurrentSlot();
  const legacySlots = loadAllSlots();
  delete legacySlots[0]._weekAcc.newCerts;
  delete legacySlots[0]._weekAcc.ownBrandRev;
  legacySlots[0]._weekAcc.streamRev = 123;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(legacySlots));
  loadSlot(0);
`, context, { filename: 'load-legacy-career.js' });
assert.equal(vm.runInContext('weekAcc.streamRev', context), 123);
assert.deepEqual(vm.runInContext('JSON.stringify(weekAcc.newCerts)', context), '[]');
const legacyWeek = vm.runInContext('state.meta.week', context);
vm.runInContext('quickAdvance()', context, { filename: 'click-legacy-week.js' });
assert.equal(vm.runInContext('state.meta.week', context), legacyWeek + 1);
assert.ok(Number.isFinite(vm.runInContext('state.artist.cash', context)));
console.log('Legacy weekly advance passed');

const startMonth = vm.runInContext('state.meta.date', context);
vm.runInContext("advanceDays(28, true, 'month')", context);
assert.ok(new Date(vm.runInContext('state.meta.date', context)) > new Date(startMonth));
assert.ok(Number.isFinite(vm.runInContext('state.artist.cash', context)));
console.log('Monthly advance passed');
