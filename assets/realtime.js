// 即時通知（Firebase Realtime Database）。
// 只用來讓大螢幕「立刻」知道要公佈；資料仍以 Google 試算表為準。
// Firebase 沒設定或載入失敗時 enabled() 回傳 false，網站照原本的輪詢方式運作。
(function () {
  var cfg = (window.APP_CONFIG || {}).FIREBASE;
  var SEND_TIMEOUT_MS = 4000;
  var ref = null, auth = null;

  try {
    if (cfg && cfg.databaseURL && window.firebase && firebase.database) {
      firebase.initializeApp(cfg);
      ref = firebase.database().ref('signal');
      if (firebase.auth) auth = firebase.auth();
    }
  } catch (e) {
    console.warn('即時通知無法啟用', e);
    ref = auth = null;
  }

  window.RT = {
    enabled: function () { return !!ref; },

    // 大螢幕用：只回報「開始監聽之後」的新通知，不重播舊的
    listen: function (onSignal) {
      if (!ref) return;
      var first = true;
      ref.on('value', function (snap) {
        var s = snap.val();
        if (first) { first = false; return; }
        if (s) onSignal(s);
      }, function (e) { console.warn('即時通知監聽失敗', e); });
    },

    // 後台用：登入主持人帳號（關掉分頁就登出，和後台密碼的保存方式一致）
    signIn: async function (email, password) {
      if (!auth) throw new Error('Firebase 沒有載入');
      await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
      await auth.signInWithEmailAndPassword(email, password);
    },
    signOut: function () { if (auth) auth.signOut(); },
    ready: function () { return !!(ref && auth && auth.currentUser); },

    newId: function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); },

    // 離線時 set() 會一直等著，所以加上時間限制
    send: function (signal) {
      if (!this.ready()) return Promise.reject(new Error('即時通知尚未登入'));
      var timer;
      return Promise.race([
        ref.set(signal),
        new Promise(function (_, reject) {
          timer = setTimeout(function () { reject(new Error('即時通知逾時')); }, SEND_TIMEOUT_MS);
        })
      ]).finally(function () { clearTimeout(timer); });
    }
  };
})();
