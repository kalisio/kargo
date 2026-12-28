// The former VuePress site registered a service worker at this URL.
// This one replaces it, clears its caches and unregisters itself, so that
// returning visitors are not stuck on the old cached site.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Caches are shared by every site of the origin: only delete those of this scope
    const names = await caches.keys()
    await Promise.all(names
      .filter(name => name.endsWith(self.registration.scope))
      .map(name => caches.delete(name)))
    await self.registration.unregister()
    const clients = await self.clients.matchAll({ type: 'window' })
    await Promise.all(clients.map(client => client.navigate(client.url)))
  })())
})
