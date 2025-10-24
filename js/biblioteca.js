const librosContainer = document.getElementById("libros");

async function cargarLibros() {
  try {
    const apiKey = window.GOOGLE_BOOKS_API_KEY;
    if (!apiKey) {
      console.error("⚠️ No se encontró la API Key. Verifica config.js");
      librosContainer.innerHTML = "<p>Error: no se encontró la API Key 😢</p>";
      return;
    }

    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=javascript&maxResults=12&key=${apiKey}`
    );
    const data = await res.json();
    console.log(data); // Para depuración

    librosContainer.innerHTML = "";

    if (!data.items || data.items.length === 0) {
      librosContainer.innerHTML = "<p>No se encontraron libros 😢</p>";
      return;
    }

    data.items.forEach((item) => {
      const libro = item.volumeInfo;
      const card = document.createElement("div");
      card.classList.add("libro-card");
      card.innerHTML = `
        <img src="${libro.imageLinks?.thumbnail || 'icons/logo.png'}" alt="${libro.title}">
        <h3>${libro.title}</h3>
        <p>${libro.authors?.join(", ") || "Autor desconocido"}</p>
        <button onclick='agregarMisLibros(${JSON.stringify(libro).replace(/"/g, "&quot;")})'>
          Agregar a Mis Libros
        </button>
      `;
      librosContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Error al cargar libros:", error);
    librosContainer.innerHTML = "<p>No se pudieron cargar los libros 😭</p>";
  }
}

function agregarMisLibros(libro) {
  let misLibros = JSON.parse(localStorage.getItem("misLibros")) || [];
  if (!misLibros.find((l) => l.title === libro.title)) {
    misLibros.push({ ...libro, estado: "En progreso" });
    localStorage.setItem("misLibros", JSON.stringify(misLibros));
    alert(`📖 "${libro.title}" agregado a tus libros`);
  } else {
    alert("⚡ Este libro ya está en tu lista");
  }
}

cargarLibros();
