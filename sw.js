// BB Styro apps: phone notifications only.
// This file caches NOTHING (no fetch handler), so it never keeps an old version of the apps.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var d = {};
  try { var j = e.data ? e.data.json() : {}; d = j.data || j; if (j.notification) { d.title = d.title || j.notification.title; d.body = d.body || j.notification.body; } } catch (x) { }
  var page = d.page || 'index.html', url = new URL(page, self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    // the app is open on the screen: it shows the update itself (bell + pop-up).
    // iPhone / iPad / Mac Safari stop sending notifications to a web app that gets updates without showing one,
    // so there the notification is always shown as well.
    var apple = /iPhone|iPad|iPod|Macintosh/.test(self.navigator.userAgent || '') && !/Android/.test(self.navigator.userAgent || '');
    var open = cs.filter(function (c) { return c.visibilityState === 'visible' && c.url.split('?')[0].split('#')[0] === url; });
    open.forEach(function (c) { c.postMessage({ type: 'bb-note' }); });
    if (open.length && !apple) return;
    return self.registration.showNotification(d.title || 'Order update', {
      body: d.body || '', tag: 'bb-' + page, renotify: true,
      icon: page === 'billing.html' ? 'icon-billing-192.png' : page === 'production.html' ? 'icon-production-192.png' : 'icon-192.png',
      data: { url: url }
    });
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    var c = cs.filter(function (c) { return c.url.split('?')[0].split('#')[0] === url; })[0];
    if (c) { c.postMessage({ type: 'bb-note' }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
