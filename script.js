const tarjetas = document.querySelectorAll(".card");
const mensaje = document.getElementById("mensaje");

tarjetas.forEach(function(tarjeta) {

    tarjeta.addEventListener("click", function() {

        tarjetas.forEach(function(item) {
            item.classList.remove("seleccionada");
        });

        tarjeta.classList.add("seleccionada");

        const tema = tarjeta.dataset.tema;

const descripciones = {
    html: "HTML: estructura y contenido de una página web.",
    css: "CSS: diseño, colores y estilos visuales.",
    javascript: "JavaScript: interactividad y funcionalidades."
};

mensaje.textContent = descripciones[tema] || "Tema seleccionado";
    });

});
const boton = document.getElementById("miBoton");

const seccionTarjetas = document.querySelector(".tarjetas");

boton.addEventListener("click", function() {

    seccionTarjetas.scrollIntoView({
        behavior: "smooth"
    });

});
const botonTema = document.getElementById("modoOscuro");

// Recuperar el tema guardado
let temaGuardado = localStorage.getItem("tema");

if (temaGuardado === "oscuro") {
    document.body.classList.add("oscuro");
    botonTema.textContent = "Modo claro ☀️";
}

// Cambiar el tema
botonTema.addEventListener("click", function() {

    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {

        localStorage.setItem("tema", "oscuro");
        botonTema.textContent = "Modo claro ☀️";

    } else {

        localStorage.setItem("tema", "claro");
        botonTema.textContent = "Modo oscuro 🌙";

    }

});
const buscador = document.getElementById("buscador");
const botonLimpiar = document.getElementById("limpiarBusqueda");
buscador.addEventListener("input", function() {

    const texto = buscador.value.toLowerCase();

    tarjetas.forEach(function(tarjeta) {

        const contenido = tarjeta.textContent.toLowerCase();

        if (contenido.includes(texto)) {
            tarjeta.style.display = "";
        } else {
            tarjeta.style.display = "none";
        }

    });
const visibles = Array.from(tarjetas).filter(function(tarjeta) {
    return tarjeta.style.display !== "none";
});

mensaje.style.display = visibles.length === 0 ? "block" : "none";

});
botonLimpiar.addEventListener("click", function() {

    buscador.value = "";

    tarjetas.forEach(function(tarjeta) {
        tarjeta.style.display = "block";
    });

    mensaje.style.display = "none";
    mensaje.textContent = "";

});