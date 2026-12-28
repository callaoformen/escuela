/* Microsoft Clarity: mapas de toques, hasta dónde bajan y grabaciones de visitas.
   Se ve en clarity.microsoft.com con la cuenta del dueño. Solo en páginas públicas
   (no en /sistema ni en /aula). Clarity oculta por defecto lo que se escribe en formularios. */
(function () {
  var ID = '10093zonrus';
  if (!ID || ID === 'CLARITY_ID') return;
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', ID);

  var pagina = (location.pathname.replace(/\/index\.html$/, '/').replace(/^.*\/escuela/, '') || '/');
  try { clarity('set', 'pagina', pagina); } catch (e) {}

  /* Toques a WhatsApp: evento "whatsapp" y etiqueta con el nombre del botón (ej. TURNO SÁBADOS Y DOMINGOS - INICIA 9 ENE) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
    if (!a) return;
    var boton = '';
    try { var t = decodeURIComponent(a.href.split('text=')[1] || ''); var m = t.match(/^\[([^\]]+)\]/); if (m) boton = m[1]; } catch (err) {}
    if (!boton) boton = (a.textContent || 'WhatsApp').replace(/\s+/g, ' ').trim().slice(0, 60);
    try { clarity('set', 'boton_whatsapp', boton); clarity('event', 'whatsapp'); } catch (err) {}
  }, true);
})();
