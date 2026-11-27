// Seleccionamos los elementos del HTML
let botones = document.querySelectorAll(".agregar");
let listaCarrito = document.getElementById("lista-carrito");
let totalHTML = document.getElementById("total");
let cantidadHTML = document.getElementById("cantidad-carrito");

// Creamos un carrito vacío
let carrito = [];

// Agregar productos
botones.forEach(function(boton) {

    boton.addEventListener("click", function() {

        let producto = boton.parentElement;

        let nombre = producto.querySelector("h2").textContent;

        let precioTexto = producto.querySelector("#precio").textContent;

        let precio = Number(
            precioTexto.replace("Precio: $", "").replace(".", "").trim()
        );

        // Verificamos si el producto ya está en el carrito
        let productoExistente = carrito.find(function(item) {
            return item.nombre === nombre;
        });

        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });

        }

        mostrarCarrito();
    });
});

// Mostrar productos del carrito
function mostrarCarrito() {

    listaCarrito.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach(function(producto, indice) {

        let item = document.createElement("div");

        let subtotal = producto.precio * producto.cantidad;

        total += subtotal;
        cantidadTotal += producto.cantidad;

        item.innerHTML = `
            <p>
                ${producto.nombre} - $${subtotal.toLocaleString("es-AR")}
            </p>
        `;

        // Botón restar
        let restar = document.createElement("button");
        restar.textContent = "-";

        restar.addEventListener("click", function() {

            producto.cantidad--;

            if (producto.cantidad === 0) {
                carrito.splice(indice, 1);
            }

            mostrarCarrito();
        });

        // Cantidad
        let cantidad = document.createElement("span");
        cantidad.textContent = " " + producto.cantidad + " ";

        // Botón sumar
        let sumar = document.createElement("button");
        sumar.textContent = "+";

        sumar.addEventListener("click", function() {

            producto.cantidad++;

            mostrarCarrito();
        });

        // Botón eliminar
        let eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";

        eliminar.addEventListener("click", function() {

            carrito.splice(indice, 1);

            mostrarCarrito();
        });

        item.appendChild(restar);
        item.appendChild(cantidad);
        item.appendChild(sumar);
        item.appendChild(eliminar);

        listaCarrito.appendChild(item);
    });

    // Mostrar mensaje si está vacío
    if (carrito.length === 0) {
        listaCarrito.innerHTML = "<p>El carrito está vacío.</p>";
    }

    // Actualizar total y cantidad
    totalHTML.textContent =
        "Total: $" + total.toLocaleString("es-AR");

    if (cantidadHTML) {
        cantidadHTML.textContent = cantidadTotal;
    }
}

// Vaciar carrito
document.getElementById("vaciar-carrito").addEventListener("click", function() {

    carrito = [];

    mostrarCarrito();
});

// Finalizar compra por WhatsApp
document.getElementById("finalizar-compra").addEventListener("click", function() {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío. Agregá algún producto.");

        return;
    }

    let mensaje = "¡Hola! Quiero realizar el siguiente pedido en MA Indumentaria:\n\n";

    let total = 0;

    carrito.forEach(function(producto) {

        let subtotal = producto.precio * producto.cantidad;

        mensaje += producto.nombre +
            " - Cantidad: " + producto.cantidad +
            " - Subtotal: $" + subtotal.toLocaleString("es-AR") + "\n";

        total += subtotal;
    });

    mensaje += "\nTOTAL: $" + total.toLocaleString("es-AR");

    mensaje += "\n\n¡Muchas gracias!";

    // Número de WhatsApp del negocio
    let telefono = "54911XXXXXXXX";

    let url = "https://wa.me/" + telefono +
        "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");
});

// Mostrar carrito al ingresar
mostrarCarrito();