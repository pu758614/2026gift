// 把 Google Apps Script 部署後得到的「網頁應用程式網址」貼在這裡（以 /exec 結尾）
window.APP_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbxTkyPhxLmuuT_9jzlK1cCqY6jMeQaAsHEKWm4R77LN1Cf8fFqIR3i-iHZYuVv2cSlh-g/exec',
  // Firebase 網頁設定（即時公佈通知用；這些值本來就是公開的，寫入權限由資料庫規則控管）
  FIREBASE: {
    apiKey: 'AIzaSyAmAqSqD2ZEsint-KsVxitEe2UP_PZQoE0',
    authDomain: 'gift-2026-dbf75.firebaseapp.com',
    databaseURL: 'https://gift-2026-dbf75-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId: 'gift-2026-dbf75',
    appId: '1:499125408549:web:1e301e5e816f39fc6040cc'
  },
  // 即時公佈的專用帳號：後台登入時用「後台密碼」自動登入它，所以兩者密碼要相同
  FIREBASE_HOST_EMAIL: 'host@gift2026.example',
  // 大螢幕輪詢間隔（毫秒，收到上次回應後再等這麼久）
  POLL_MS: 1500,
  // 查詢超過這麼久沒回應就放棄重查（毫秒）
  TIMEOUT_MS: 8000,
  // 動態展示按 ← → 放大禮物時，停留的秒數
  CAROUSEL_SEC: 6,
  // 動態展示的預設移動速度 1～10（大螢幕工具列可即時調整）
  MARQUEE_SPEED: 3
};
