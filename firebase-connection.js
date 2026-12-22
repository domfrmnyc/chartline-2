async function initializeChartlineFirebase() {
  const report = message => window.ChartlineCloud.connectionStatus(message);
  const config = window.ChartlineFirebaseConfig;
  if (!config || !config.projectId || !config.appId || !config.apiKey) {
    report('Firebase web configuration is missing. Local saves are active.');
    return;
  }

  try {
    const [appSdk, firestoreSdk, authSdk] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js'),
      import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js')
    ]);

    const app = appSdk.initializeApp(config);
    const db = firestoreSdk.getFirestore(app);
    const auth = authSdk.getAuth(app);

    let stopLiveSync = null;

    window.ChartlineFirebase = {
      db,
      auth,
      connectPlayer(accountId) {
        const store = window.ChartlineCloud.firestoreStore(db, accountId, firestoreSdk);
        return window.ChartlineCloud.connect(store, accountId);
      },
      disconnectPlayer() {
        window.ChartlineCloud.disconnect();
      },
      signUp: (email, password) => authSdk.createUserWithEmailAndPassword(auth, email, password),
      logIn: (email, password) => authSdk.signInWithEmailAndPassword(auth, email, password),
      logInWithGoogle: () => authSdk.signInWithPopup(auth, new authSdk.GoogleAuthProvider()),
      logOut: () => authSdk.signOut(auth)
    };

    const authBox = document.getElementById('authBox');
    const authLoggedIn = document.getElementById('authLoggedIn');
    const authEmail = document.getElementById('authEmail');
    const authPassword = document.getElementById('authPassword');
    const authUserEmail = document.getElementById('authUserEmail');

    document.getElementById('authSignUp')?.addEventListener('click', async () => {
      try {
        await window.ChartlineFirebase.signUp(authEmail.value.trim(), authPassword.value);
      } catch (e) { alert(e.message); }
    });

    document.getElementById('authLogIn')?.addEventListener('click', async () => {
      try {
        await window.ChartlineFirebase.logIn(authEmail.value.trim(), authPassword.value);
      } catch (e) { alert(e.message); }
    });

    document.getElementById('authGoogle')?.addEventListener('click', async () => {
      try {
        await window.ChartlineFirebase.logInWithGoogle();
      } catch (e) { alert(e.message); }
    });

    document.getElementById('authLogOut')?.addEventListener('click', () => {
      window.ChartlineFirebase.logOut();
    });

    authSdk.onAuthStateChanged(auth, (user) => {
      if (stopLiveSync) {
        stopLiveSync();
        stopLiveSync = null;
      }

      if (authBox) authBox.hidden = !!user;
      if (authLoggedIn) authLoggedIn.hidden = !user;
      if (authUserEmail) authUserEmail.textContent = user ? `Signed in: ${user.email}` : '';

      if (user) {
        window.ChartlineFirebase.connectPlayer(user.uid);

        // Live sync: detect saves made from another tab or device
        let firstSnapshot = true;
        const metaRef = firestoreSdk.doc(db, 'chartlinePlayers', user.uid, 'library', 'metadata');
        stopLiveSync = firestoreSdk.onSnapshot(metaRef, (snap) => {
          if (firstSnapshot) {
            firstSnapshot = false;
            return;
          }
          if (snap.exists() && !snap.metadata.hasPendingWrites && !document.hasFocus()) {
            window.ChartlineFirebase.connectPlayer(user.uid);
          }
        });
      } else {
        window.ChartlineFirebase.disconnectPlayer();
        report('Sign in to sync cloud saves. Local saves are active.');
      }
    });
  } catch (err) {
    console.error(err);
    report('Firebase could not initialize. Local saves are active.');
  }
}
initializeChartlineFirebase();
