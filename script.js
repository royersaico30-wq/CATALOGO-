
// NÚMERO COMERCIAL DE WHATSAPP
const numeroWhatsApp = "51930379406";

// CATÁLOGO PRINCIPAL
const catalogo = document.getElementById("catalogo");

// CARGAR PRODUCTOS GUARDADOS
function obtenerProductos() {
    try {
        return JSON.parse(localStorage.getItem("productosSV")) || [];
    } catch (error) {
        return [];
    }
}

let productosGuardados = obtenerProductos();

// CREAR TARJETA DE PRODUCTO
function crearTarjetasDinamicas() {
    if (!catalogo) return;

    // Evitar duplicados al actualizar el catálogo
    catalogo.querySelectorAll(".producto-dinamico").forEach((elemento) => {
        elemento.remove();
    });

    productosGuardados.forEach((producto) => {
        const yaExiste = [...catalogo.querySelectorAll(".producto h3")]
            .some((titulo) =>
                titulo.textContent.trim().toLowerCase() ===
                producto.nombre.trim().toLowerCase()
            );

        if (yaExiste) return;

        const tarjeta = document.createElement("article");
        tarjeta.className = "producto producto-dinamico";

        if (producto.imagen) {
            const contenedorImagen = document.createElement("div");
            contenedorImagen.className = "imagen-producto";

            const fotografia = document.createElement("img");
            fotografia.src = producto.imagen;
            fotografia.alt = producto.nombre;
            fotografia.loading = "lazy";

            contenedorImagen.appendChild(fotografia);
            tarjeta.appendChild(contenedorImagen);
        }

        const informacion = document.createElement("div");
        informacion.className = "informacion";

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const marca = document.createElement("p");
        marca.textContent = "Marca: " + producto.marca;

        const precio = document.createElement("p");
        precio.className = "precio";
        precio.textContent = "S/ " + producto.precio;

        const caracteristicas = document.createElement("p");
        caracteristicas.textContent = producto.caracteristicas;

        informacion.append(titulo, marca, precio, caracteristicas);
        tarjeta.appendChild(informacion);
        catalogo.appendChild(tarjeta);
    });

    agregarBotonesWhatsApp();
}

// IMPORTAR PRODUCTOS DESDE ARCHIVO JSON
function prepararImportacion() {
    if (window.location.protocol !== "file:" || !catalogo) return;

    const contenedor = document.createElement("div");
    contenedor.style.padding = "15px";
    contenedor.style.textAlign = "center";

    const botonImportar = document.createElement("button");
    botonImportar.textContent = "Cargar productos del panel";
    botonImportar.style.padding = "12px 20px";
    botonImportar.style.background = "#075985";
    botonImportar.style.color = "white";
    botonImportar.style.border = "none";
    botonImportar.style.borderRadius = "8px";
    botonImportar.style.cursor = "pointer";

    const selectorArchivo = document.createElement("input");
    selectorArchivo.type = "file";
    selectorArchivo.accept = ".json,application/json";
    selectorArchivo.style.display = "none";

    botonImportar.addEventListener("click", () => {
        selectorArchivo.click();
    });

    selectorArchivo.addEventListener("change", () => {
        const archivo = selectorArchivo.files[0];
        if (!archivo) return;

        const lector = new FileReader();

        lector.onload = () => {
            try {
                const datos = JSON.parse(lector.result);

                if (!Array.isArray(datos)) {
                    throw new Error("El archivo no contiene una lista de productos.");
                }

                const productosValidos = datos.filter((producto) =>
                    producto &&
                    typeof producto.nombre === "string" &&
                    typeof producto.marca === "string"
                );

                const combinados = new Map();

                productosGuardados.forEach((producto) => {
                    combinados.set(producto.nombre.toLowerCase(), producto);
                });

                productosValidos.forEach((producto) => {
                    combinados.set(producto.nombre.toLowerCase(), producto);
                });

                productosGuardados = [...combinados.values()];

                try {
                    localStorage.setItem(
                        "productosSV",
                        JSON.stringify(productosGuardados)
                    );
                } catch (error) {
                    console.warn("No se pudo guardar en localStorage.", error);
                }

                crearTarjetasDinamicas();

                alert(
                    "Importación correcta. Productos cargados: " +
                    productosValidos.length
                );

            } catch (error) {
                alert("No se pudo importar el archivo JSON. Comprueba que sea válido.");
                console.error(error);
            }

            selectorArchivo.value = "";
        };

        lector.readAsText(archivo);
    });

    contenedor.append(botonImportar, selectorArchivo);
    catalogo.parentElement.insertBefore(contenedor, catalogo);
}

// AGREGAR BOTONES DE WHATSAPP
function agregarBotonesWhatsApp() {
    const productos = document.querySelectorAll(".producto");

    productos.forEach((producto) => {
        if (producto.querySelector(".whatsapp-producto")) return;

        const titulo = producto.querySelector("h3");
        const precio = producto.querySelector(".precio");
        const informacion = producto.querySelector(".informacion");

        if (!titulo || !precio || !informacion) return;

        const mensaje =
            `Hola, estoy interesado en el ${titulo.textContent.trim()} ` +
            `de S&V CELULARES. ¿Está disponible? Su precio publicado es ` +
            `${precio.textContent.trim()}.`;

        const boton = document.createElement("a");
        boton.href =
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
        boton.textContent = "Consultar por WhatsApp";
        boton.className = "whatsapp-producto";
        boton.target = "_blank";
        boton.rel = "noopener noreferrer";

        informacion.appendChild(boton);
    });
}

// BUSCADOR DE CELULARES
const campoBusqueda = document.getElementById("buscarCelular");
const botonLimpiar = document.getElementById("limpiarBusqueda");
const mensajeBusqueda = document.getElementById("mensajeBusqueda");

if (campoBusqueda && botonLimpiar && mensajeBusqueda) {
    campoBusqueda.addEventListener("input", function () {
        const busqueda = campoBusqueda.value.toLowerCase().trim();
        let encontrados = 0;

        document.querySelectorAll(".producto").forEach((producto) => {
            const contenido = producto.textContent.toLowerCase();

            if (contenido.includes(busqueda)) {
                producto.style.display = "";
                encontrados++;
            } else {
                producto.style.display = "none";
            }
        });

        mensajeBusqueda.textContent =
            busqueda === ""
                ? ""
                : encontrados + " equipo(s) encontrado(s)";
    });

    botonLimpiar.addEventListener("click", function () {
        campoBusqueda.value = "";

        document.querySelectorAll(".producto").forEach((producto) => {
            producto.style.display = "";
        });

        mensajeBusqueda.textContent = "";
        campoBusqueda.focus();
    });
}

// INICIAR CATÁLOGO
prepararImportacion();
crearTarjetasDinamicas();
