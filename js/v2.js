/* AVANTEH v2 — JS puro, offline. Nada é enviado a servidor algum. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');

  // Cabeçalho que ganha corpo ao rolar
  var hdr = d.querySelector('.hdr');
  var onScroll = function () { if (hdr) hdr.classList.toggle('solid', window.scrollY > 24); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Menu móvel
  var btn = d.querySelector('.menu-btn'), nav = d.getElementById('nav');
  if (btn && nav) {
    var close = function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Menu'; };
    btn.addEventListener('click', function () {
      var o = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', o ? 'true' : 'false');
      btn.textContent = o ? 'Fechar' : 'Menu';
      if (hdr && o) hdr.classList.add('solid');
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); btn.focus(); } });
  }

  // Revelar ao rolar (sem JS ou com redução de movimento, tudo aparece)
  var els = [].slice.call(d.querySelectorAll('.rv'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  }

  // Marcador "prévia — conteúdo a validar"
  var pv = d.querySelector('.pv');
  if (pv) {
    var pb = pv.querySelector('button'), panel = pv.querySelector('.panel');
    pb.addEventListener('click', function () {
      var o = panel.classList.toggle('open');
      pb.setAttribute('aria-expanded', o ? 'true' : 'false');
      d.body.classList.toggle('show-av', o);
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) { panel.classList.remove('open'); d.body.classList.remove('show-av'); pb.setAttribute('aria-expanded', 'false'); pb.focus(); } });
  }

  // Contato: formulário local (não envia nada)
  var form = d.getElementById('form-contato');
  if (form) {
    var q = new URLSearchParams(location.search).get('perfil');
    var sel = d.getElementById('f-perfil');
    if (sel && (q === 'hotel' || q === 'treinar')) sel.value = q;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var m = d.getElementById('f-msg-ok');
      m.textContent = 'Prévia de design: nada foi enviado nem guardado. No site publicado, este formulário precisará de um destino definido (e-mail comercial ou sistema), de aviso de privacidade (LGPD) e de consentimento.';
      m.classList.add('show'); m.focus();
    });
  }
})();
