self.addEventListener("widgetinstall", event => {
  event.waitUntil((async () => {
    
    await event.widget.setContent({
      template: "text",
      text: "✨ 'Leer es soñar con los ojos abiertos.'"
    });
  })());
});

self.addEventListener("widgetupdate", event => {
  event.waitUntil((async () => {
    const frases = [
      "📘 'Un libro es un sueño que tienes en tus manos.'",
      "💫 'Las palabras son la forma más poderosa de magia.'",
      "🌙 'Cada lector crea un libro diferente.'"
    ];
    const frase = frases[Math.floor(Math.random() * frases.length)];
    await event.widget.setContent({
      template: "text",
      text: frase
    });
  })());
});
