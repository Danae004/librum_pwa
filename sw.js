const CACHE_NAME = "librum-v1";

const FILES_TO_CACHE = [
  "./",                 // raíz relativa
  "./index.html",
  "./biblioteca.html",
  "./frases.html",
  "./mislibros.html",
  "./perfil.html",
  "./explorar-libros.html",
  "./css/style.css",
  "./js/app.js",
  "./js/biblioteca.js",
  "./js/mislibros.js",
  "./js/frases.js",
  "./js/explorar-libros.js",
  "./js/widget-frases.js",
  "./js/widget-libros.js",
  "./icons/logo.png"
];


self.addEventListener("install", (event) => {
  console.log("Service Worker instalando...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Archivos en caché:", FILES_TO_CACHE);
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting(); // Hace que se active inmediatamente
});

// 🔁 ACTIVACIÓN Y LIMPIEZA DE CACHÉS ANTIGUOS
self.addEventListener("activate", (event) => {
  console.log("Service Worker activado");
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("Eliminando caché antigua:", key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim(); // Reclama el control de las páginas
});

// 🌐 INTERCEPTAR PETICIONES Y USAR EL CACHÉ
self.addEventListener("fetch", (event) => {
  // Evitar interceptar solicitudes a la API de Google Books (no se pueden cachear)
  if (event.request.url.includes("googleapis.com")) {
    return fetch(event.request);
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      return (
        response ||
        fetch(event.request)
          .then((networkResponse) => {
            // Guardar nuevas respuestas en caché dinámicamente
            return caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, networkResponse.clone());
              return networkResponse;
            });
          })
          .catch(() => {
            // Si no hay conexión y el archivo no está en caché
            if (event.request.destination === "document") {
              return caches.match("/index.html");
            }
          })
      );
    })
  );
});