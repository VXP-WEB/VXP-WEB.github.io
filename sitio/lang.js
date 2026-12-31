/* Botón "English" (Google Translate) + carga de los secretos */
(function () {
  var me = document.currentScript;
  // Atajo del dueño: abre el panel instalado en su PC (en otra computadora no hace nada)
  var atajo = '';
  addEventListener('keydown', function (e) {
    var t = e.target;
    if ((t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) || e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1) return;
    atajo = (atajo + e.key.toLowerCase()).slice(-9);
    if (atajo === 'vxpmatraz') { atajo = ''; location.href = 'vxppanel:abrir'; }
  });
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
