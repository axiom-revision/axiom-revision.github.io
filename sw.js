/* Axiom offline cache, generated at build time. */
const CACHE = 'axiom-swdxlt';
const FILES = ["./","./assets/index-D-Jdpm-X.js","./assets/Account-j4Zd4UMV.js","./assets/Calculator-BikJiuvx.js","./assets/Dashboard-B9St47g0.js","./assets/Diagnostic-BFaAZFMg.js","./assets/Diagram-BjzhNOoG.js","./assets/Flashcards-DTNhmASu.js","./assets/HomeSample-CW8Od6S_.js","./assets/Mistakes-W_-svbfh.js","./assets/Mock-CqYF5G87.js","./assets/MockPrint-DtD_-glT.js","./assets/Onboarding-CsKI16bI.js","./assets/Plan-Bg4pFwoQ.js","./assets/Practice-BRbiAu6c.js","./assets/Privacy-CH9oizz9.js","./assets/Progress-CD3ZoPjy.js","./assets/QuestionCard-BVbvx6Sm.js","./assets/ResumeCard-CUslI0Ig.js","./assets/RichText-B6ixjoIo.js","./assets/Settings-DFJcSJ5z.js","./assets/Topics-8qPrUXwF.js","./assets/Workspace-BqDgGI9s.js","./assets/adaptive-CJTdmYV1.js","./assets/algebra-BMHvPQ7A.js","./assets/ao-SXTbdV-8.js","./assets/bits-D8RahKb1.js","./assets/diagnostic-BGYzqjuM.js","./assets/dist-CxbayDaX.js","./assets/formulaSheet-DBL4tZ9P.js","./assets/registry-CoPwsMOK.js","./assets/score-BRTMwTm1.js","./assets/select-C18DzaS_.js","./assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","./assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","./assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","./assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","./assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","./assets/KaTeX_Main-Bold-Cx986IdX.woff2","./assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","./assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","./assets/KaTeX_Main-Regular-B22Nviop.woff2","./assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","./assets/KaTeX_Math-Italic-t53AETM-.woff2","./assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","./assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","./assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","./assets/KaTeX_Script-Regular-D3wIWfF6.woff2","./assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","./assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","./assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","./assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","./assets/RichText-DzL1HKLl.css","./assets/index-B3kLcEmA.css","./assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","./assets/inter-cyrillic-wght-normal-2agz58b6.woff2","./assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","./assets/inter-greek-wght-normal-Cya7PFu9.woff2","./assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","./assets/inter-latin-wght-normal-B-_oQOMI.woff2","./assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","./assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","./assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","./assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","./favicon.svg","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener('install', (e) => {
  // the first version takes control at once; an update waits for the page to ask
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => { if (!self.registration.active) return self.skipWaiting(); }));
});
self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  // keep the previous version's files for one more version: a tab still open on it (a mock
  // exam, say) can go on loading them; anything older is deleted
  e.waitUntil((async () => {
    const meta = await caches.open('axiom-meta');
    const was = await meta.match('current');
    // with no record yet (the first update to this scheme), keep everything this time
    const keep = new Set([CACHE, 'axiom-meta', was ? await was.text() : CACHE]);
    if (was) for (const k of await caches.keys()) if (k.startsWith('axiom-') && !keep.has(k)) await caches.delete(k);
    await meta.put('current', new Response(CACHE));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // pages: the network first, so updates arrive; the cached app when offline
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; }).catch(() => caches.match(req).then((r) => r || caches.match('./'))));
    return;
  }
  // build files have content hashes in their names, so a cached copy is always right
  e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })));
});
