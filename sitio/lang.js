/* Botón "English" (Google Translate) + carga de los secretos */
(function () {
  var me = document.currentScript;
  // Entrada del editor: en Privacidad, 7 clics en el titulo y despues la palabra
  if (/\/privacidad(\.html)?$/.test(location.pathname)) {
    var clics = 0, atajo = '', titulo = document.querySelector('main h1, article h1, h1');
    if (titulo) titulo.addEventListener('click', function () { clics++; });
    addEventListener('keydown', function (e) {
      if (clics < 7 || e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1) return;
      atajo = (atajo + e.key.toLowerCase()).slice(-9);
      if (atajo === 'vxpmatraz') { clics = 0; atajo = ''; location.href = 'https://vxp-puerta.vxp-void.workers.dev/'; }
    });
  }
  var a = document.getElementById('translate-link');
  var h = location.hostname;
  // En la versión traducida no hace falta ni el botón ni los secretos
  if (h.indexOf('translate.goog') !== -1) { if (a) a.style.display = 'none'; return; }
  if (a) {
    var proxy = h.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
    a.href = 'https://' + proxy + location.pathname +
      '?_x_tr_sl=es&_x_tr_tl=en&_x_tr_hl=en&_x_tr_pto=wapp';
  }
  if (me && me.src) {
    var load = function (name, next) {
      var s = document.createElement('script');
      s.src = me.src.replace('lang.js', name); s.defer = true;
      if (next) { s.onload = next; s.onerror = next; }
      document.body.appendChild(s);
    };
    // Primero tus frases (si existen) y después los secretos
    load('frases.js', function () { load('llaves.js', function () { load('secretos.js'); }); });
  }
})();
