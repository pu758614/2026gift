(function () {
  var cfg = window.APP_CONFIG || {};

  function configured() {
    return cfg.API_URL && cfg.API_URL.indexOf('請換成') === -1;
  }

  async function handle(res) {
    if (!res.ok) throw new Error('連線失敗 (' + res.status + ')');
    var data = await res.json();
    if (!data.ok) throw new Error(data.error || '發生錯誤');
    return data;
  }

  window.API = {
    configured: configured,
    get: async function (action) {
      if (!configured()) throw new Error('尚未設定 API_URL（assets/config.js）');
      // Apps Script 偶爾會卡住幾十秒：超過時間就放棄，讓輪詢重查一次
      // （只用在查詢；POST 放棄後重送可能造成重複資料）
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, cfg.TIMEOUT_MS || 8000);
      try {
        var res = await fetch(cfg.API_URL + '?action=' + encodeURIComponent(action) + '&t=' + Date.now(), { signal: ctrl.signal });
        return await handle(res);
      } catch (e) {
        if (ctrl.signal.aborted) throw new Error('連線逾時，重試中…');
        throw e;
      } finally {
        clearTimeout(timer);
      }
    },
    post: async function (payload) {
      if (!configured()) throw new Error('尚未設定 API_URL（assets/config.js）');
      // text/plain 避免 CORS preflight（Apps Script 不支援 OPTIONS）
      var res = await fetch(cfg.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return handle(res);
    }
  };

  window.escapeHtml = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
})();
