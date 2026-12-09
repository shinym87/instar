// 인터넷이 될 때는 항상 최신 파일을 받고, 안 될 때만 저장본으로 연다.
// memo-app과 주소(shinym87.github.io)를 함께 쓰므로 'haebom-'으로 시작하는 저장본만 다룬다.
const CACHE = 'haebom-v2';
const SHARE = 'haebom-share'; // 다른 앱에서 공유한 내용을 잠깐 두는 곳
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('haebom-') && k !== CACHE && k !== SHARE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function keepShared(request) {
  const form = await request.formData(), files = form.getAll('media').filter(f => typeof f !== 'string');
  await caches.delete(SHARE);
  const box = await caches.open(SHARE);
  await Promise.all(files.map((f, i) => box.put('./shared/' + i, new Response(f))));
  const word = k => String(form.get(k) || '');
  await box.put('./shared/meta', new Response(JSON.stringify({ title: word('title'), text: word('text'), url: word('url'), files: files.map(f => ({ name: f.name, type: f.type })) })));
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/share')) {
    const open = () => Response.redirect(new URL('./?shared=1#add', self.registration.scope).href, 303);
    e.respondWith(keepShared(e.request).then(open, open));
    return;
  }
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // AI 요청은 건드리지 않음
  const saved = async () => {
    const c = await caches.open(CACHE);
    return await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('./index.html')) || Response.error();
  };
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(res => {
        if (res.ok && !url.search) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
        return res;
      })
      .catch(saved)
  );
});
