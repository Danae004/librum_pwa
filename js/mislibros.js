const contenedor = document.getElementById("misLibrosContainer");

function mostrarMisLibros() {
  const misLibros = JSON.parse(localStorage.getItem("misLibros")) || [];
  contenedor.innerHTML = "";

  if (misLibros.length === 0) {
    contenedor.innerHTML = "<p>No tienes libros aún 😢</p>";
    return;
  }

  misLibros.forEach((libro, index) => {
    const div = document.createElement("div");
    div.classList.add("libro-card");
    div.innerHTML = `
      <img src="${libro.imageLinks?.thumbnail || 'icons/logo.png'}" alt="${libro.title}">
      <h3>${libro.title}</h3>
      <p>${libro.authors?.join(", ") || "Autor desconocido"}</p>
      <label>Estado:
        <select onchange="actualizarEstado(${index}, this.value)">
          <option value="En progreso" ${libro.estado === "En progreso" ? "selected" : ""}>En progreso</option>
          <option value="Terminado" ${libro.estado === "Terminado" ? "selected" : ""}>Terminado</option>
        </select>
      </label>
      <button onclick="eliminarLibro(${index})">Eliminar</button>
    `;
    contenedor.appendChild(div);
  });
}

function actualizarEstado(index, nuevoEstado) {
  const misLibros = JSON.parse(localStorage.getItem("misLibros")) || [];
  misLibros[index].estado = nuevoEstado;
  localStorage.setItem("misLibros", JSON.stringify(misLibros));
  mostrarMisLibros();
}

function eliminarLibro(index) {
  const misLibros = JSON.parse(localStorage.getItem("misLibros")) || [];
  misLibros.splice(index, 1);
  localStorage.setItem("misLibros", JSON.stringify(misLibros));
  mostrarMisLibros();
}

document.addEventListener("DOMContentLoaded", mostrarMisLibros);
