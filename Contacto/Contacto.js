// Archivo: contact.js

// Función para manejar el envío del formulario
function submitForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
  
    // Validación de campos
    if (!name || !email || !message) {
      alert("Por favor, completa todos los campos.");
      return;
    }
  
    if (!validateEmail(email)) {
      alert("Por favor, ingresa un email válido.");
      return;
    }
  
    // Simulación de envío (puedes reemplazar esto con lógica de backend)
    alert(`¡Gracias por contactarnos, ${name}! Tu mensaje ha sido enviado con éxito.`);
    document.getElementById("contactForm").reset();
  }
  
  // Función para validar el formato del email
  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  