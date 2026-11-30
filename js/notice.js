// One-off closure notices. Each shows a banner on every page from `from` until the end of
// `until` (restaurant time, America/Los_Angeles), then disappears by itself. Days listed here
// are also blocked for online ordering (see ORDER.closedDates in js/site-config.js).
(function () {
  var NOTICES = [
    {
      id: 'closed-2026-11-30', from: '2026-11-28', until: '2026-11-30',
      text: {
        en: 'Closed Monday, November 30 for cleaning. We reopen Tuesday, December 1 at 11 AM.',
        ru: 'В понедельник, 30 ноября, закрыто на уборку. Откроемся во вторник, 1 декабря, в 11:00.',
        ky: '30-ноябрь, дүйшөмбү — тазалоо үчүн жабык. 1-декабрь, шейшемби, саат 11:00дө ачылабыз.',
        es: 'Cerrado el lunes 30 de noviembre por limpieza. Reabrimos el martes 1 de diciembre a las 11 AM.',
      },
    },
  ];

  var today;
  try {
    today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  } catch (e) { return; }
  var n = NOTICES.filter(function (x) { return today >= x.from && today <= x.until; })[0];
  if (!n) return;
  try { if (sessionStorage.getItem('nm-notice') === n.id) return; } catch (e) {}

  function show() {
    var bar = document.createElement('div');
    bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:10000;display:flex;align-items:center;gap:12px;' +
      'padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:#8c2219;color:#fff;' +
      'font:500 15px/1.4 Jost,system-ui,sans-serif;box-shadow:0 -6px 24px rgba(0,0,0,.3)';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0 auto;text-align:center;flex:1';
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close');
    close.style.cssText = 'border:0;background:none;color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:0 4px';
    close.onclick = function () {
      bar.remove();
      try { sessionStorage.setItem('nm-notice', n.id); } catch (e) {}
    };
    var render = function () {
      var l = document.documentElement.lang;
      p.textContent = n.text[l] || n.text.en;
    };
    render();
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    bar.appendChild(p);
    bar.appendChild(close);
    document.body.appendChild(bar);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
