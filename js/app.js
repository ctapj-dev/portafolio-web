const grilla = document.getElementById("grilla");
const chips = document.querySelectorAll(".chip");
const buscador = document.getElementById("buscador");

let filtroActual = "todos";
let consultaActual = "";

function normalizarTexto(valor) {
  return valor.toLowerCase().trim();
}

function escaparHtml(valor) {
  return String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function obtenerProyectosFiltrados() {
  return PROYECTOS.filter((proyecto) => {
    const coincideCategoria =
      filtroActual === "todos" || proyecto.categoria === filtroActual;

    const contenido = [
      proyecto.titulo,
      proyecto.resumen,
      proyecto.stack,
      proyecto.estado
    ]
      .join(" ")
      .toLowerCase();

    const coincideBusqueda = contenido.includes(consultaActual);

    return coincideCategoria && coincideBusqueda;
  });
}

function crearTarjeta(proyecto) {
  const estadoNormalizado = normalizarTexto(proyecto.estado)
    .replaceAll(" ", "-");

  return `
    <a class="tarjeta tarjeta-enlace" href="${proyecto.url}">
      <div class="tarjeta-icono">${escaparHtml(proyecto.sigla)}</div>
      <h2>${escaparHtml(proyecto.titulo)}</h2>
      <p>${escaparHtml(proyecto.resumen)}</p>
      <div class="tarjeta-pie">
        <span class="etiqueta">${escaparHtml(proyecto.stack)}</span>
        <span class="estado" data-estado="${estadoNormalizado}">
          ${escaparHtml(proyecto.estado)}
        </span>
      </div>
    </a>
  `;
}

function renderizarProyectos() {
  const proyectos = obtenerProyectosFiltrados();

  if (proyectos.length === 0) {
    grilla.innerHTML = `
      <p class="sin-resultados">
        No se encontraron proyectos con ese filtro.
      </p>
    `;
    return;
  }

  grilla.innerHTML = proyectos.map(crearTarjeta).join("");
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filtroActual = chip.dataset.filtro;

    chips.forEach((elemento) => {
      elemento.classList.remove("activo");
    });

    chip.classList.add("activo");
    renderizarProyectos();
  });
});

buscador.addEventListener("input", (evento) => {
  consultaActual = normalizarTexto(evento.target.value);
  renderizarProyectos();
});

renderizarProyectos();