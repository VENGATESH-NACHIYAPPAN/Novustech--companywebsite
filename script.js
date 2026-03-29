
let menuClick = document.getElementById("menuclick");
let menuBar = document.getElementById("menubar");

menuClick.addEventListener("click", function () {
  menuBar.classList.toggle("active");
});