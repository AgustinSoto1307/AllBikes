const productos = [
  { id: 1, nombre: "SLP 10 Pro R29 2025", precio: 315000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2022/11/17192-NG7BA7RJ11-1-300x300.jpg" },
  { id: 2, nombre: "SLP 5 Pro R29 2025", precio: 268000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2024/09/17191-NG7VR4VR5-1-300x300.jpg" },
  { id: 3, nombre: "SLP 25 Pro R29 2025", precio: 312000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2021/08/17222-GI11NG7BA5-1-300x300.jpg" },
  { id: 4, nombre: "SLP 10 Lady R29", precio: 290000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2023/02/SLP10LADY-NELI-300x300.jpg" },
  { id: 5, nombre: "SLP 5 Lady R29", precio: 270000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2022/02/DSC_4856-22-300x300.jpg" },
  { id: 6, nombre: "SLP 5 Woman R29", precio: 250000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2022/02/DSC_4918-69-300x300.jpg" },
  { id: 7, nombre: "SLP Carbon RB R29", precio: 2415000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2022/11/DSC_4515-60-scaled-300x300.jpg" },
  { id: 8, nombre: "SLP MTB Carbon Limited R29", precio: 1700000, imagen: "https://biciperetti.com.ar/wp-content/uploads/2022/11/blanco-azul-300x300.jpg" },
  { id: 9, nombre: "SLP E-Bike MTB EM-2 2024", precio: 1100500, imagen: "https://biciperetti.com.ar/wp-content/uploads/2022/08/SLP-E-BIKE-EM1-300x300.jpg" },
];

// Variables de paginación
const productosPorPagina = 6;
let paginaActual = 1;

// Función para renderizar productos
function renderizarProductos(pagina = 1) {
  const inicio = (pagina - 1) * productosPorPagina;
  const fin = inicio + productosPorPagina;
  const productosPagina = productos.slice(inicio, fin);

  const contenedorProductos = document.querySelector(".container-products");
  contenedorProductos.innerHTML = ""; // Limpia el contenedor

  productosPagina.forEach(producto => {
    const card = document.createElement("div");
    card.className = "col-md-4";
    card.innerHTML = `
      <div class="product-card">
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h5>${producto.nombre}</h5>
        <p class="price">$${producto.precio.toLocaleString()}</p>
        <button data-id="${producto.id}">COMPRAR</button>
      </div>
    `;
    contenedorProductos.appendChild(card);
  });

  // Agrega eventos a los botones de comprar
  document.querySelectorAll(".product-card button").forEach(boton => {
    boton.addEventListener("click", e => {
      const idProducto = e.target.dataset.id;
      const productoSeleccionado = productos.find(p => p.id == idProducto);
      alert(`Has agregado "${productoSeleccionado.nombre}" al carrito.`);
    });
  });
}

// Función para configurar la paginación
function configurarPaginacion() {
  const contenedorPaginacion = document.querySelector(".pagination");
  contenedorPaginacion.innerHTML = ""; // Limpia la paginación

  const totalPaginas = Math.ceil(productos.length / productosPorPagina);

  for (let i = 1; i <= totalPaginas; i++) {
    const pagina = document.createElement("li");
    pagina.className = "page-item";
    pagina.innerHTML = `<a class="page-link" href="#">${i}</a>`;
    pagina.addEventListener("click", () => {
      paginaActual = i;
      renderizarProductos(paginaActual);
    });
    contenedorPaginacion.appendChild(pagina);
  }
}

// Función de búsqueda
function buscarProductos(termino) {
  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(termino.toLowerCase())
  );

  const contenedorProductos = document.querySelector(".container-products");
  contenedorProductos.innerHTML = ""; // Limpia el contenedor

  productosFiltrados.forEach(producto => {
    const card = document.createElement("div");
    card.className = "col-md-4";
    card.innerHTML = `
      <div class="product-card">
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h5>${producto.nombre}</h5>
        <p class="price">$${producto.precio.toLocaleString()}</p>
        <button data-id="${producto.id}">COMPRAR</button>
      </div>
    `;
    contenedorProductos.appendChild(card);
  });

  if (productosFiltrados.length === 0) {
    contenedorProductos.innerHTML = "<p class='col-12 text-center'>No se encontraron productos.</p>";
  }
}

// Evento para la barra de búsqueda
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  const termino = e.target.querySelector("input").value;
  buscarProductos(termino);
});

// Inicialización
renderizarProductos(paginaActual);
configurarPaginacion();
