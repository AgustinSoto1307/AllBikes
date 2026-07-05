// Imágenes principales y miniaturas
const mainImage = document.querySelector(".main-image img");
const thumbnails = document.querySelectorAll(".thumbnail-images img");

// Actualiza la imagen principal al hacer clic en las miniaturas
thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    const newSrc = thumbnail.src; // Obtener la fuente de la miniatura
    mainImage.src = newSrc; // Cambiar la imagen principal
    // Agregar un borde activo a la miniatura seleccionada
    thumbnails.forEach((thumb) => thumb.classList.remove("active"));
    thumbnail.classList.add("active");
  });
});

// Selección de colores
const colorBoxes = document.querySelectorAll(".colors .color-box");
let selectedColor = null;

colorBoxes.forEach((colorBox) => {
  colorBox.addEventListener("click", () => {
    // Marcar el color seleccionado
    colorBoxes.forEach((box) => box.classList.remove("selected"));
    colorBox.classList.add("selected");
    selectedColor = colorBox.className.split(" ")[1]; // Obtener el nombre del color
    console.log("Color seleccionado:", selectedColor);
  });
});

// Selección de tallas
const sizeBoxes = document.querySelectorAll(".sizes .size-box");
let selectedSize = null;

sizeBoxes.forEach((sizeBox) => {
  sizeBox.addEventListener("click", () => {
    if (!sizeBox.classList.contains("unavailable")) {
      // Marcar la talla seleccionada
      sizeBoxes.forEach((box) => box.classList.remove("selected"));
      sizeBox.classList.add("selected");
      selectedSize = sizeBox.textContent; // Obtener la talla seleccionada
      console.log("Talla seleccionada:", selectedSize);
    }
  });
});

// Manejo del botón "Agregar al carrito"
const addToCartButton = document.querySelector(".btn-add-cart");

addToCartButton.addEventListener("click", () => {
  if (!selectedColor || !selectedSize) {
    alert("Por favor selecciona un color y una talla antes de agregar al carrito.");
    return;
  }

  // Lógica para agregar al carrito (puedes integrarlo con tu sistema de carrito)
  const productName = document.querySelector("h1").textContent;
  const productPrice = document.querySelector(".product-price").textContent;

  alert(`Producto agregado al carrito:\n- Producto: ${productName}\n- Color: ${selectedColor}\n- Talla: ${selectedSize}\n- Precio: ${productPrice}`);
});
