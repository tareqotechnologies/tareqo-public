// Arranque da Web (SEC-06). Ficheiro externo, e não <script> inline, para a
// CSP não precisar de 'unsafe-inline' em script-src.
(function () {
  // Content Security Policy (SEC-06). O GitHub Pages não deixa definir
  // cabeçalhos, por isso a política entra como <meta> inserida aqui — este
  // script corre no <head>, antes do flutter_bootstrap.js e de qualquer
  // outro script. É a MESMA de web/_headers, que acrescenta frame-ancestors
  // e upgrade-insecure-requests (ignorados numa meta).
  //
  // Origens externas: Supabase (REST/Auth/Storage/Realtime), CanvasKit e
  // fontes de recurso (gstatic), Sentry (SDK JS + ingest) e os leitores de
  // código de barras do mobile_scanner (unpkg/jsdelivr). 'wasm-unsafe-eval'
  // é exigido pelo CanvasKit e pelo zxing-wasm; 'unsafe-inline' só em
  // style-src (o motor do Flutter injeta estilos).
  //
  // Em localhost fica desligada: o modo debug do Flutter injeta um script
  // inline. Para testar a política localmente, abrir com ?csp=1.
  var CSP =
    "default-src 'self'; script-src 'self' 'wasm-unsafe-eval' https://www.gstatic.com https://browser.sentry-cdn.com https://unpkg.com https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.supabase.co; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' data: blob: https://*.supabase.co wss://*.supabase.co https://www.gstatic.com https://fonts.gstatic.com https://*.sentry.io https://unpkg.com https://cdn.jsdelivr.net; worker-src 'self' blob:; media-src 'self' blob:; manifest-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'";
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (!local || /[?&]csp=1(&|$)/.test(location.search)) {
    var meta = document.createElement('meta');
    meta.httpEquiv = 'Content-Security-Policy';
    meta.content = CSP;
    document.head.appendChild(meta);
  }

  // Anti-clickjacking enquanto o alojamento (GitHub Pages) não permite o
  // cabeçalho frame-ancestors / X-Frame-Options: dentro de um iframe de outro
  // site a app fica invisível e tenta abrir-se na janela de topo.
  if (window.self !== window.top) {
    document.documentElement.style.display = 'none';
    try {
      window.top.location.replace(window.self.location.href);
    } catch (e) {
      // O browser bloqueou a navegação do topo: a página continua escondida.
    }
  }

  // Remove o ecrã de abertura assim que o Flutter desenha o 1.º frame
  // (evento padrão do embedder web; o #splash é só visual).
  window.addEventListener('flutter-first-frame', function () {
    var splash = document.getElementById('splash');
    if (splash) splash.remove();
  });
})();
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="303d6b86-c319-5fda-9957-980210504883")}catch(e){}}();
//# debugId=303d6b86-c319-5fda-9957-980210504883
