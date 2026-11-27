
/* =====================================
   WHATSAPP INDIVIDUAL POR PRODUCTO
   S&V CELULARES
===================================== */

// Número comercial de WhatsApp
const numeroWhatsApp = "51930379406";

// Seleccionar todos los celulares del catálogo
const productos = document.querySelectorAll(".producto");

// Recorrer cada producto
productos.forEach((producto) => {

    // Obtener nombre del celular
    const nombre = producto.querySelector("h3").textContent.trim();

    // Obtener precio
    const precio = producto.querySelector(".precio").textContent.trim();

    // Crear mensaje automático
    const mensaje = `Hola, estoy interesado en el ${nombre} de S&V CELULARES. ¿Está disponible? Su precio publicado es ${precio}.`;

    // Crear enlace de WhatsApp
    const boton = document.createElement("a");

    boton.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    boton.textContent = "Consultar por WhatsApp";

    boton.className = "whatsapp-producto";

    boton.target = "_blank";

    boton.rel = "noopener noreferrer";

    // Agregar botón a la información del producto
    producto.querySelector(".informacion").appendChild(boton);

});

/* =====================================
   BUSCADOR DE CELULARES
===================================== */

const campoBusqueda = document.getElementById("buscarCelular");
const botonLimpiar = document.getElementById("limpiarBusqueda");
const mensajeBusqueda = document.getElementById("mensajeBusqueda");

campoBusqueda.addEventListener("input", function () {

    const busqueda = campoBusqueda.value
        .toLowerCase()
        .trim();

    let encontrados = 0;

    productos.forEach((producto) => {

        const contenido = producto.textContent.toLowerCase();

        if (contenido.includes(busqueda)) {
            producto.style.display = "";
            encontrados++;
        } else {
            producto.style.display = "none";
        }

    });

    if (busqueda === "") {
        mensajeBusqueda.textContent = "";
    } else {
        mensajeBusqueda.textContent =
            encontrados + " equipo(s) encontrado(s)";
    }

});

botonLimpiar.addEventListener("click", function () {

    campoBusqueda.value = "";

    productos.forEach((producto) => {
        producto.style.display = "";
    });

    mensajeBusqueda.textContent = "";

    campoBusqueda.focus();

});
