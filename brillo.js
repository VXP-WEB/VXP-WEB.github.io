// Destellos del primer enlace y boton para activarlos o pausarlos
(function () {
  var main = document.querySelector('main.links');
  var primero = main && main.querySelector('.subtitle + .link-btn');
  if (!primero) return;
  [[-3, -12, 1.3, 0], [22, -14, .8, .5], [68, -13, 1, 1.1], [97, -8, 1.2, .3], [-4, 70, .9, .8], [35, 88, 1.1, 1.3], [78, 86, .8, .2], [98, 66, 1.3, .9]]
    .forEach(function (p) {
      var s = document.createElement('span');
      s.className = 'vxp-chispa'; s.textContent = '✦'; s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'left:' + p[0] + '%;top:' + p[1] + '%;font-size:' + p[2] + 'rem;animation-delay:' + p[3] + 's';
      primero.appendChild(s);
    });
  var guardado = null;
  try { guardado = localStorage.getItem('vxp_brillos'); } catch (e) {}
  // Sin eleccion previa se respeta la preferencia del sistema
  var activo = guardado ? guardado === 'si' : !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var boton = document.createElement('button');
  boton.type = 'button'; boton.className = 'vxp-anima-boton';
  function pinta() {
    main.classList.toggle('vxp-anima', activo);
    boton.textContent = activo ? '⏸ Pausar animaciones' : '✨ Activar animaciones';
  }
  boton.addEventListener('click', function () {
    activo = !activo;
    try { localStorage.setItem('vxp_brillos', activo ? 'si' : 'no'); } catch (e) {}
    pinta();
  });
  main.appendChild(boton);
  pinta();
})();
