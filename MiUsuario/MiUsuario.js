// Función para manejar el inicio de sesión
function login() {
  const email = document.getElementById("email").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validación de campos
  if (!email || !username || !password) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  if (!validateEmail(email)) {
    alert("Por favor, ingresa un correo electrónico válido.");
    return;
  }

  // Simulación de autenticación
  alert(`¡Bienvenido, ${username}! Has iniciado sesión correctamente.`);
  document.getElementById("loginForm").reset();

  // Redirigir al usuario a la página de su perfil después de iniciar sesión
  window.location.href = '../Interfaz/Interfaz.html'; // Redirigir a MiUsuario
}

// Función para validar el formato del correo electrónico
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
