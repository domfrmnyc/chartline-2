async function initializeChartlineFirebase() {
  const report = message => window.ChartlineCloud.connectionStatus(message);
  const config = window.ChartlineFirebaseConfig;
  if (!config || !config.projectId || !config.appId || !config.apiKey) {
    report('Firebase web configuration is missing. Local saves are active.');
    return;
  }
  try {
    const [appSdk, firestoreSdk] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js')
    ]);
    const app = appSdk.initializeApp(config);
    const db = firestoreSdk.getFirestore(app);
    window.ChartlineFirebase = {
      db,
      connectPlayer(accountId) {
        const store = window.ChartlineCloud.firestoreStore(db, accountId, firestoreSdk);
        return window.ChartlineCloud.connect(store, accountId);
      },
      disconnectPlayer() { window.ChartlineCloud.disconnect(); }
    };
    report('Firebase initialized. Player account connection is still needed.');
  } catch (_) {
    report('Firebase could not initialize. Local saves are active.');
  }
}
initializeChartlineFirebase();
