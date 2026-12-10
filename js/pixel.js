/* Píxel de Meta "barberia" (1305602467145144) + conteo de clics.
   Qué mide, para verlo en el Administrador de eventos de Meta:
   - PageView: cada visita a una página pública de la escuela.
   - Contact: cada toque a un botón de WhatsApp (con el nombre del botón en "boton").
   - Schedule: cada toque a "Separa tu clase gratuita".
   - ClicWhatsApp (personalizado): igual que Contact, con boton y pagina, para comparar botones.
   - VerVideo (personalizado): cada video que alguien reproduce.
   No se envía ningún dato personal: solo qué botón o video se tocó y en qué página. */
(function () {
  var ID = '1305602467145144';
  // La cola de eventos existe desde el inicio (no se pierde nada), pero el código de Meta (~200 KB)
  // se descarga recién cuando la página ya cargó, para que no la haga lenta.
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    var cargado = false;
    function cargar() { if (cargado) return; cargado = true; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }
    function luego() { setTimeout(cargar, 2500); }
    if (b.readyState === 'complete') luego(); else f.addEventListener('load', luego);
    ['pointerdown', 'scroll', 'keydown'].forEach(function (ev) { f.addEventListener(ev, function () { setTimeout(cargar, 800); }, { once: true, passive: true }); });
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', ID);
  fbq('track', 'PageView');

  var pagina = (location.pathname.replace(/\/index\.html$/, '/').replace(/^.*\/escuela/, '') || '/') ;
  if (pagina === '' ) pagina = '/';

  function nombreBoton(a) {
    var tag = '';
    try { var t = decodeURIComponent((a.href.split('text=')[1] || '')); var m = t.match(/^\[([^\]]+)\]/); if (m) tag = m[1]; } catch (e) {}
    if (!tag) tag = (a.getAttribute('data-boton') || a.textContent || 'WhatsApp').replace(/\s+/g, ' ').trim().slice(0, 60);
    return tag;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
    if (!a) return;
    var boton = nombreBoton(a);
    var datos = { boton: boton, pagina: pagina, content_name: boton };
    try {
      fbq('track', 'Contact', datos);
      fbq('trackCustom', 'ClicWhatsApp', datos);
      if (/CLASE GRATUITA/i.test(boton)) fbq('track', 'Schedule', datos);
    } catch (err) {}
  }, true);

  var vistos = {};
  document.addEventListener('play', function (e) {
    var v = e.target; if (!v || v.tagName !== 'VIDEO' || v.muted && v.loop) return;
    var src = (v.currentSrc || v.src || '').split('/').pop();
    if (vistos[src]) return; vistos[src] = 1;
    try { fbq('trackCustom', 'VerVideo', { video: src, pagina: pagina }); } catch (err) {}
  }, true);
})();
