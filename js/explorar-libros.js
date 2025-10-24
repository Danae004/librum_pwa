async function cargarPreview() {
  const contenedor = document.getElementById("previewLibros");

  try {
    const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=fiction&maxResults=5&key=${GOOGLE_BOOKS_API_KEY}`);
    const data = await res.json();

    contenedor.innerHTML = "";
    data.items.slice(0, 5).forEach(item => {
      const libro = item.volumeInfo;
      const card = document.createElement("div");
      card.classList.add("libro-card");
      card.innerHTML = `
        <img src="${libro.imageLinks?.thumbnail || 'icons/logo.png'}" alt="${libro.title}">
        <h3>${libro.title}</h3>
        <p>${libro.authors?.join(", ") || "Autor desconocido"}</p>
      `;
      contenedor.appendChild(card);
    });
  } catch (error) {
    console.error("Error al cargar libros:", error);
  }
}

cargarPreview();
