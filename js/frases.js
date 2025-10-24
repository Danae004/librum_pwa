const frases = [
  { texto: "“Somos lo que pensamos. Todo lo que somos surge con nuestros pensamientos.”", autor: "Buda" },
  { texto: "“No todos los que vagan están perdidos.”", autor: "J.R.R. Tolkien" },
  { texto: "“La lectura es una conversación con las mentes más grandes del pasado.”", autor: "René Descartes" },
  { texto: "“Los libros son espejos: solo se ve en ellos lo que uno ya lleva dentro.”", autor: "Carlos Ruiz Zafón" },
  { texto: "“Un lector vive mil vidas antes de morir.”", autor: "George R.R. Martin" },
  { texto: "“Lee para vivir.”", autor: "Gustave Flaubert" },
  { texto: "“Los libros son un narcótico para el alma.”", autor: "Virginia Woolf" },
  { texto: "“Cada libro es un viaje sin mapa.”", autor: "Desconocido" }
];

function mostrarFrase() {
  const random = frases[Math.floor(Math.random() * frases.length)];
  const contenedor = document.getElementById("frase-del-dia");
  contenedor.innerHTML = `
    <blockquote class="frase-card">
      <p>${random.texto}</p>
      <footer>— ${random.autor}</footer>
    </blockquote>
  `;
}

mostrarFrase();
setInterval(mostrarFrase, 8000);
