
// BASE DE DATOS LOCAL
let productos = JSON.parse(localStorage.getItem("productosSV")) || [];

// ELEMENTOS HTML
const formulario = document.getElementById("formProducto");
const contenedor = document.getElementById("listaProductos");
const seccionFormulario = document.getElementById("formularioProducto");
const botonNuevo = document.getElementById("btnNuevoProducto");
const botonCancelar = document.getElementById("btnCancelar");

// CAMPOS
const nombre = document.getElementById("nombre");
const marca = document.getElementById("marca");
const precio = document.getElementById("precio");
const caracteristicas = document.getElementById("caracteristicas");
const imagen = document.getElementById("imagen");

// BOTÓN PARA EXPORTAR PRODUCTOS
const botonExportar = document.createElement("button");
botonExportar.textContent = "Exportar productos JSON";
botonExportar.type = "button";
botonExportar.style.marginLeft = "10px";
botonNuevo.insertAdjacentElement("afterend", botonExportar);

// MOSTRAR PRODUCTOS
function mostrarProductos() {
    contenedor.innerHTML = "";

    if (productos.length === 0) {
        contenedor.textContent = "Todavía no hay celulares registrados.";
        return;
    }

    productos.forEach((producto, indice) => {
        const tarjeta = document.createElement("div");
        tarjeta.style.border = "1px solid #ddd";
        tarjeta.style.padding = "15px";
        tarjeta.style.marginTop = "15px";
        tarjeta.style.borderRadius = "8px";

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const detalle = document.createElement("p");
        detalle.textContent = "Marca: " + producto.marca;

        const costo = document.createElement("p");
        costo.textContent = "Precio: S/ " + producto.precio;

        const descripcion = document.createElement("p");
        descripcion.textContent = producto.caracteristicas;

        tarjeta.append(titulo, detalle, costo, descripcion);

        if (producto.imagen) {
            const fotografia = document.createElement("img");
            fotografia.src = producto.imagen;
            fotografia.alt = producto.nombre;
            fotografia.style.width = "120px";
            fotografia.style.display = "block";
            tarjeta.appendChild(fotografia);
        }

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.style.background = "#dc2626";

        botonEliminar.addEventListener("click", () => {
            if (confirm("¿Deseas eliminar este celular?")) {
                productos.splice(indice, 1);
                guardarProductos();
            }
        });

        tarjeta.appendChild(botonEliminar);
        contenedor.appendChild(tarjeta);
    });
}

// GUARDAR PRODUCTOS
function guardarProductos() {
    try {
        localStorage.setItem("productosSV", JSON.stringify(productos));
        mostrarProductos();
    } catch (error) {
        alert("No se pudieron guardar los productos. Prueba con fotografías más pequeñas.");
        console.error(error);
    }
}

// EXPORTAR PRODUCTOS A JSON
botonExportar.addEventListener("click", () => {
    const contenido = JSON.stringify(productos, null, 2);
    const archivo = new Blob([contenido], {
        type: "application/json"
    });

    const enlace = document.createElement("a");
    const url = URL.createObjectURL(archivo);

    enlace.href = url;
    enlace.download = "productos.json";
    enlace.click();

    URL.revokeObjectURL(url);

    alert("Productos exportados. Guarda el archivo en la carpeta datos.");
});

// ABRIR FORMULARIO
botonNuevo.addEventListener("click", () => {
    formulario.reset();
    seccionFormulario.style.display = "block";
    nombre.focus();
});

// CANCELAR
botonCancelar.addEventListener("click", () => {
    seccionFormulario.style.display = "none";
    formulario.reset();
});

// REGISTRAR CELULAR
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nuevoProducto = {
        nombre: nombre.value.trim(),
        marca: marca.value.trim(),
        precio: Number(precio.value),
        caracteristicas: caracteristicas.value.trim()
    };

    if (
        !nuevoProducto.nombre ||
        !nuevoProducto.marca ||
        !nuevoProducto.caracteristicas ||
        !Number.isFinite(nuevoProducto.precio) ||
        nuevoProducto.precio < 0
    ) {
        alert("Completa correctamente todos los campos.");
        return;
    }

    const archivoImagen = imagen.files[0];

    if (archivoImagen) {
        if (!archivoImagen.type.startsWith("image/")) {
            alert("Selecciona un archivo de imagen válido.");
            return;
        }

        if (archivoImagen.size > 500 * 1024) {
            alert("Selecciona una fotografía de menos de 500 KB.");
            return;
        }

        const lector = new FileReader();

        lector.onload = function () {
            nuevoProducto.imagen = lector.result;
            productos.push(nuevoProducto);
            guardarProductos();

            formulario.reset();
            seccionFormulario.style.display = "none";
            alert("Celular registrado correctamente.");
        };

        lector.onerror = function () {
            alert("No se pudo leer la fotografía.");
        };

        lector.readAsDataURL(archivoImagen);
    } else {
        productos.push(nuevoProducto);
        guardarProductos();

        formulario.reset();
        seccionFormulario.style.display = "none";
        alert("Celular registrado correctamente.");
    }
});

// INICIO
mostrarProductos();
