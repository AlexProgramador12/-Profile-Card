// Obtener los botones
const boton1 = document.getElementById("btn1");
const boton2 = document.getElementById("btn2");

// Animación al pasar el ratón (hover) para el Botón 1
boton1.addEventListener("mouseover", function () {
  boton1.classList.add("shake-animation");
});
// Eliminar la clase para que la animación se pueda repetir
boton1.addEventListener("mouseout", function () {
  boton1.classList.remove("shake-animation");
});

// Animación al hacer clic (click) para el Botón 2
boton2.addEventListener("mouseover", function () {
  boton2.classList.add("fade-animation");
});

boton2.addEventListener("mouseout", function () {
  boton2.classList.remove("fade-animation");
});
