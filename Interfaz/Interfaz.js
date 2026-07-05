document.addEventListener('DOMContentLoaded', () => {
  // Funcionalidad para la barra de búsqueda
  const searchForm = document.querySelector('.form-inline');
  searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const query = searchForm.querySelector('input[type="search"]').value.trim();
      if (query) {
          alert(`Buscando productos relacionados con: ${query}`);
          // Aquí puedes redirigir a la página de búsqueda o filtrar productos
          window.location.href = `buscar.html?q=${encodeURIComponent(query)}`;
      }
  });

  // Vinculación con la página de bicicletas
  const bici = document.querySelector("#bicicletas");
  bici.addEventListener("click", () => {
      window.location.assign("../Bicicletas/Bicicletas.html"); // Redirige a la página de bicicletas
  });

  // Manejo de filtros (puedes aplicar lógica para actualizar productos)
  const filters = document.querySelectorAll('aside input[type="checkbox"]');
  filters.forEach(filter => {
      filter.addEventListener('change', () => {
          const selectedFilters = Array.from(filters)
              .filter(f => f.checked)
              .map(f => f.nextSibling.textContent.trim());
          console.log('Filtros seleccionados:', selectedFilters);
          alert(`Aplicando filtros: ${selectedFilters.join(', ')}`);
          // Aquí puedes agregar lógica para actualizar los productos mostrados
      });
  });

  // Botones principales del menú
  const menuButtons = document.querySelectorAll('.menu-buttons .btn');
  menuButtons.forEach(button => {
      button.addEventListener('click', () => {
          switch (button.textContent.trim()) {
              case 'Accesorios':
                  window.location.href = "../Accesorios/Accesorios.html"; // Redirige a la página de accesorios
                  break;
              case 'Sobre Nosotros':
                  window.location.href = "../SobreNosotros/SobreNosotros.html"; // Redirige a la página de sobre nosotros
                  break;
              case 'Contacto':
                  window.location.href = "../Contacto/Contacto.html"; // Redirige a la página de contacto
                  break;
              case 'Mi Usuario':
                  window.location.href = "../MiUsuario/MiUsuario.html"; // Redirige a la página de contacto
                  break;
              case 'Registrarse':
                  window.location.href = "../Registrarse/Registrarse.html"; // Redirige a la página de contacto
                  break;
              default:
                  console.log('Sección no reconocida');
          }
      });
  });

  // Botones de acciones (Inicio, Mi Usuario, Registrarse)
  const mainButtons = document.querySelectorAll('.navbar .btn');
  mainButtons.forEach(button => {
      button.addEventListener('click', () => {
          switch (button.textContent.trim()) {
              case 'Mi Usuario':
                  window.location.href = "../MiUsuario/MiUsuario.html"; // Redirige a la página de usuario
                  break;
              case 'Registrarse':
                  window.location.href = "../Registrarse/Registrarse.html"; // Redirige a la página de registro
                  break;
              default:
                  console.log('Botón no reconocido');
          }
      });
  });

  // Simulación de "Comprar" en las tarjetas de producto
  const buyButtons = document.querySelectorAll('.card .btn-primary');
  buyButtons.forEach(button => {
      button.addEventListener('click', (event) => {
          const productTitle = button.parentElement.querySelector('.card-title').textContent;
          alert(`Has agregado "${productTitle}" al carrito`);
          // Aquí puedes agregar lógica para agregar el producto al carrito
      });
  });
});
