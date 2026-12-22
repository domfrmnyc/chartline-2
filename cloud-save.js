(function (root) {
  'use strict';

  const empty = () => [null, null, null, null];
  const signature = slots => JSON.stringify(slots);
  function valid(slots) {
    return Array.isArray(slots) && slots.length === 4 &&
      slots.every(s => s === null || (s && typeof s === 'object' && s.meta && s.artist));
  }

  // The host supplies an initialized Firestore instance, SDK functions, and
  // the current player's account ID. This module does not manage accounts.
  function firestoreStore(db, accountId, sdk) {
    if (!db || typeof accountId !== 'string' || !accountId ||
        !sdk || !sdk.doc || !sdk.runTransaction) throw Error('Missing cloud connection.');
    const meta = sdk.doc(db, 'chartlinePlayers', accountId, 'library', 'metadata');
    const refs = [0, 1, 2, 3].map(i =>
      sdk.doc(db, 'chartlinePlayers', accountId, 'slots', String(i)));
    return {
      read() {
        return sdk.runTransaction(db, async tx => {
          const m = await tx.get(meta);
          const docs = await Promise.all(refs.map(ref => tx.get(ref)));
          const slots = docs.map(d => d.exists() ? JSON.parse(d.data().json) : null);
          if (!valid(slots)) throw Error('Cloud library could not be read.');
          return { revision: m.exists() ? m.data().revision : 0, slots };
        });
      },
      write(expected, slots, previous) {
        if (!valid(slots) || !valid(previous)) return Promise.reject(Error('Invalid library.'));
        const json = slots.map(s => JSON.stringify(s));
        if (json.some(s => new TextEncoder().encode(s).length > 900000)) {
          return Promise.reject(Error('A career is too large for cloud storage.'));
        }
        return sdk.runTransaction(db, async tx => {
          const m = await tx.get(meta);
          const revision = m.exists() ? m.data().revision : 0;
          if (revision !== expected) {
            const error = Error('Cloud copy changed.');
            error.code = 'chartline-conflict';
            throw error;
          }
          refs.forEach((ref, i) => {
            if (json[i] === JSON.stringify(previous[i])) return;
            if (slots[i] === null) tx.delete(ref);
            else tx.set(ref, { json: json[i] });
          });
          tx.set(meta, { revision: revision + 1 });
          return revision + 1;
        });
      }
    };
  }

  let store = null, remote = null, baseline = null, account = '';
  let mode = 'offline', timer = null, generation = 0, running = false;
  const local = () => {
    const slots = root.loadAllSlots();
    return valid(slots) ? slots : null;
  };
  function status(text, choices = false) {
    const el = document.getElementById('cloudSaveStatus');
    const buttons = document.getElementById('cloudSaveChoices');
    const retry = document.getElementById('cloudRetry');
    if (el) el.textContent = text;
    if (buttons) buttons.hidden = !choices;
    if (retry) retry.hidden = !(store && mode === 'error');
  }
  function remember(revision, slots) {
    baseline = { revision, signature: signature(slots) };
    // The signature stays on this device and is used only for comparisons.
    try { localStorage.setItem('chartline_cloud_baseline_' + account, JSON.stringify(baseline)); }
    catch (_) { /* Local storage may be full. */ }
  }
  function schedule() {
    clearTimeout(timer);
    if (mode === 'ready') {
      status('Changes saved on this device. Cloud sync pending.');
      timer = setTimeout(flush, 15000);
    }
  }
  async function flush() {
    if (!store || mode !== 'ready' || running) return;
    const slots = local();
    if (!slots) { status('Local library could not be read. Cloud copy unchanged.'); return; }
    if (signature(slots) === baseline.signature) { status('Cloud saves are up to date.'); return; }
    const gen = generation, currentStore = store, previous = remote;
    running = true;
    status('Saving to cloud…');
    try {
      const revision = await currentStore.write(previous.revision, slots, previous.slots);
      if (gen !== generation) return;
      remote = { revision, slots };
      remember(revision, slots);
      status('Cloud saves are up to date.');
    } catch (err) {
      if (gen !== generation) return;
      mode = 'error';
      status(err.code === 'chartline-conflict'
        ? 'Cloud changed on another device. Reconnect to compare copies.'
        : 'Cloud save failed. Your local copy is still on this device.');
    } finally {
      running = false;
      if (gen === generation && mode === 'ready' && local() &&
          signature(local()) !== baseline.signature) schedule();
    }
  }
  async function connect(nextStore, accountId) {
    disconnect();
    if (!nextStore || typeof accountId !== 'string' || !accountId) return;
    store = nextStore; account = accountId;
    const gen = generation;
    status('Checking cloud saves…');
    try {
      const result = await store.read();
      if (gen !== generation) return;
      if (!valid(result.slots) || !Number.isInteger(result.revision)) throw Error('Invalid cloud library.');
      remote = result;
      const slots = local();
      if (!slots) throw Error('Invalid local library.');
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem('chartline_cloud_baseline_' + account)); } catch (_) {}
      if (signature(slots) === signature(remote.slots)) {
        mode = 'ready'; remember(remote.revision, slots);
        status('Cloud saves are up to date.');
      } else if (saved && saved.revision === remote.revision &&
          saved.signature !== signature(slots) && saved.signature === signature(remote.slots)) {
        baseline = saved; mode = 'ready'; schedule();
      } else {
        mode = 'choice';
        status('Device and cloud libraries differ. Choose which copy to keep.', true);
      }
    } catch (_) {
      if (gen !== generation) return;
      mode = 'error';
      status('Cloud unavailable. Local saves remain active.');
    }
  }
  function disconnect() {
    generation++;
    clearTimeout(timer);
    store = null; remote = null; baseline = null; account = ''; mode = 'offline';
    status('Cloud connection unavailable. Local saves are still active.');
  }
  async function useLocal() {
    if (mode !== 'choice' || !confirm('Replace the cloud library with this device’s four slots?')) return;
    const slots = local();
    if (!slots) return;
    remember(remote.revision, remote.slots);
    mode = 'ready';
    await flush();
  }
  function useRemote() {
    if (mode !== 'choice' || !confirm('Replace this device’s four slots with the cloud library?')) return;
    // Stop the active career before replacing local slots.
    root.replaceCareerLibrary(remote.slots);
    mode = 'ready'; remember(remote.revision, remote.slots);
    status('Cloud library loaded.');
  }
  function localChanged() {
    if (mode === 'ready') schedule();
  }

  root.ChartlineCloud = {
    firestoreStore, connect, disconnect, localChanged, flush,
    connectionStatus(message) { if (mode === 'offline') status(message); }
  };
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('cloudUseLocal').addEventListener('click', useLocal);
    document.getElementById('cloudUseRemote').addEventListener('click', useRemote);
    document.getElementById('cloudRetry').addEventListener('click', () => {
      if (store) connect(store, account);
    });
  });
  root.addEventListener('focus', () => {
    if (store && mode === 'ready' && !running) connect(store, account);
  });
})(window);
