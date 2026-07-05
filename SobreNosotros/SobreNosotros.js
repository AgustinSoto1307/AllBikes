// Para simular una funcionalidad dinámica (como un formulario o cargar contenido)
document.addEventListener("DOMContentLoaded", () => {
    console.log("Página cargada correctamente.");
    
    // Simular envío del formulario del footer
    const emailForm = document.querySelector("form");
    emailForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Gracias por suscribirte. Te mantendremos informado.");
    });
  });
  