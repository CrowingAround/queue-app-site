// Shows "You're up" as a phone notification and opens the club's page when it is tapped. Nothing is stored for offline use.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url ?? '/', self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((pages) => {
      const page = pages.find((p) => p.url === url) ?? pages.find((p) => p.url.startsWith(url));
      return page ? page.focus() : self.clients.openWindow(url);
    }),
  );
});
