document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form'); // Selecciona el formulario
  
    form.addEventListener('submit', (event) => {
      event.preventDefault(); // Evita el envío predeterminado del formulario
  
      // Captura los valores ingresados
      const email = document.getElementById('email').value.trim();
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      const repeatPassword = document.getElementById('repeatPassword').value.trim();
  
      // Validaciones
      let errors = [];
  
      if (!email || !validateEmail(email)) {
        errors.push('Por favor, introduce un correo válido.');
      }
  
      if (!username) {
        errors.push('El nombre de usuario es obligatorio.');
      }
  
      if (!password) {
        errors.push('La contraseña es obligatoria.');
      } else if (password.length < 6) {
        errors.push('La contraseña debe tener al menos 6 caracteres.');
      }
  
      if (password !== repeatPassword) {
        errors.push('Las contraseñas no coinciden.');
      }
  
      if (errors.length > 0) {
        showErrors(errors);
        return;
      }
  
      // Si todo está bien, simula el registro exitoso
      alert(`Registro exitoso para el usuario: ${username}`);
      form.reset(); // Limpia el formulario
    });
  
    // Valida si el correo tiene un formato válido
    function validateEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }
  
    // Muestra errores en una alerta o en un contenedor
    function showErrors(errors) {
      alert('Errores encontrados:\n' + errors.join('\n'));
    }
  });
  