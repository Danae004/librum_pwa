// js/app.js

// Verifica si el navegador soporta Service Workers
if ("serviceWorker" in navigator) {
  // Intenta registrar el Service Worker
  navigator.serviceWorker
    .register("./sw.js") // 👈 aquí se ajusta la ruta dependiendo de dónde corres el servidor
    .then((reg) => console.log("✅ Service Worker registrado:", reg))
    .catch((err) => console.log("❌ Error registrando SW:", err));
} else {
  console.log("El navegador no soporta Service Workers 😢");
}
