const slider = document.getElementById("slider");
const valor = document.getElementById("valor");

// Mostrar valor inicial
valor.textContent = slider.value;

// Actualizar cuando se mueve el slider
slider.addEventListener("input", () => {
    valor.textContent = slider.value;
});