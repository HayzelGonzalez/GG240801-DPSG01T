/* =================================================== */
/* DATOS DE PRODUCTOS */
/* =================================================== */

const productos = [
    {
        // Cada objeto representa un producto con sus especificaciones
        id: 1,
        nombre: "Laptop",
        precio: 395.00,
        stock: 30,
        imagen: "imagenes/laptop.jpg",

        marca: "Acer.",
        modelo: "A515-46-R3UB",
        pantalla: "15,6 Pulgadas",
        color: "Plateado.",
        disco: "128 GB",
        cpu: "Ryzen 3",
        ram: "4 GB",
        sistema: "Windows.",
        especiales: "Lector de huellas digitales. Teclado retroiluminado.",
        grafica: "Integrado."
    },

    {
        id: 2,
        nombre: "Celular",
        precio: 240.99,
        stock: 40,
        imagen: "imagenes/celular.jpg",

        marca: "Samsung",
        sistema: "Android.",
        tamañoRam: "8 GB",
        modelo: "Snapdragon",
        velocidad: "3,2 GHz",
        capacidad: "128 GB",
        tamaño: "6,1 Pulgadas",
        resolucion: "1920 x 1080",
        velocidadact: "up to 120Hz",
        nombremod: "Galaxy S23"
    },

    {
        id: 3,
        nombre: "Teclado",
        precio: 33.99,
        stock: 35,
        imagen: "imagenes/teclado.jpg",

        marca: "Logitech",
        dispositivos: "Chromebook, Mac, PC.",
        conectividad: "Bluetooth.",
        descripcion: "Inalámbrico.",
        recomendacion: "Educación, Empresa, Personal, Uso diario, Videojuegos.",
        caracteristicas: "Ligero, Portátil.",
        color: "Grafito.",
        estilo: "PC.",
        dimensiones: "10,98''l. x 4,88''an. x 0,6''al. pulgadas",
        material: "Plástico."
    },

    {
        id: 4,
        nombre: "Mouse",
        precio: 25.49,
        stock: 35,
        imagen: "imagenes/mouse.jpg",

        marca: "Logitech",
        color: "Negro.",
        conectividad: "USB",
        caracteristicas: "luminación RGB Lightsync.",
        deteccion: "Óptica."
    }
];// FIN DE: DATOS DE PRODUCTOS

/* =================================================== */
/* MANEJO DE EVENTOS (BOTONES +, -, AGREGAR, ELIMINAR) */
/* =================================================== */

document.addEventListener("click", function(e) {

    // Botón +
    if (e.target.classList.contains("mas")) {
        const contador = e.target.closest(".contador");
        const valorSpan = contador.querySelector(".valor");
        let valor = parseInt(valorSpan.textContent);
        const producto = e.target.closest(".producto");
        const stockSpan = producto.querySelector(".stock-num");
        const stock = parseInt(stockSpan.textContent);

        if (valor < stock) {
            valor++;
            valorSpan.textContent = valor;
        }
    }

    // Botón -
    if (e.target.classList.contains("menos")) {
        const contador = e.target.closest(".contador");
        const valorSpan = contador.querySelector(".valor");
        let valor = parseInt(valorSpan.textContent);

        if (valor > 1) {
            valor--;
            valorSpan.textContent = valor;
        }
    }

    // Botón AGREGAR
    if (e.target.classList.contains("btn-agregar")) {

        const producto = e.target.closest(".producto");

        const contador = producto.querySelector(".contador");
        const cantidad = parseInt(contador.querySelector(".valor").textContent);

        const prodId = contador.dataset.id;

        const stockSpan = document.getElementById(`stock-${prodId}`);
        const carritoSpan = document.getElementById(`carrito-${prodId}`);

        let stockActual = parseInt(stockSpan.textContent);
        let carritoActual = parseInt(carritoSpan.textContent);

        // Caso 1: No hay stock. (rojo)
        if (stockActual === 0) {
            alert("No hay productos disponibles en stock.");
            return;
        }

        // Caso 2: Intenta agregar más de lo disponible. (rojo) 
        if (cantidad > stockActual) {
            alert(`Solo hay ${stockActual} producto(s) disponibles.`);
            return;
        }

        // Caso válido
        if (cantidad > 0) {

            stockActual -= cantidad;
            carritoActual += cantidad;

            stockSpan.textContent = stockActual;
            carritoSpan.textContent = carritoActual;

            alert(`Se agregaron ${cantidad} producto(s) al carrito.`);

            // Reiniciar contador a 1
            contador.querySelector(".valor").textContent = 1;
        }

        actualizarColores(producto);
        actualizarCarritoFlotante();
    }

    // Botón ELIMINAR
    if (e.target.classList.contains("btn-eliminar")) {

        const producto = e.target.closest(".producto");

        const contador = producto.querySelector(".contador");
        const cantidad = parseInt(contador.querySelector(".valor").textContent);

        const stockSpan = producto.querySelector(".stock-num");
        const carritoSpan = producto.querySelector(".carrito-num");

        let stockActual = parseInt(stockSpan.textContent);
        let carritoActual = parseInt(carritoSpan.textContent);

        // No permitir eliminar más de lo que hay en carrito
        if (cantidad > carritoActual) {
            alert("No puedes eliminar más productos de los que hay en el carrito.");
            return;
        }

        stockActual += cantidad;
        carritoActual -= cantidad;

        stockSpan.textContent = stockActual;
        carritoSpan.textContent = carritoActual;

        alert(`Se eliminaron ${cantidad} producto(s) al carrito.`);

        // Reiniciar contador a 1
        contador.querySelector(".valor").textContent = 1;
        actualizarColores(producto);
        actualizarCarritoFlotante();
    }
});// FIN DE: MANEJO DE EVENTOS (BOTONES +, -, AGREGAR, ELIMINAR)

/* =================================================== */
/* ACTUALIZAR COLORES DE STOCK Y CARRITO */
/* =================================================== */

function actualizarColores(producto) {

    const stockSpan = producto.querySelector(".stock-num");
    const carritoSpan = producto.querySelector(".carrito-num");

    let stockActual = parseInt(stockSpan.textContent);
    let carritoActual = parseInt(carritoSpan.textContent);

    // STOCK (ROJO)
    if (stockActual <= 10) {
        stockSpan.classList.add("stock-bajo");
    } else {
        stockSpan.classList.remove("stock-bajo");
    }

    // CARRITO (ROJO)
    if (carritoActual === 0) {
        carritoSpan.style.color = "red";
    } else {
        carritoSpan.style.color = "#0b3d91";
    }
}// FIN DE LA FUNCIÓN: actualizarColores

/* =================================================== */
/* ACTUALIZAR BOTÓN CARRITO FLOTANTE */
/* =================================================== */

function actualizarCarritoFlotante() {
    let total = 0;

    document.querySelectorAll(".carrito-num").forEach(span => {
        total += parseInt(span.textContent);
    });

    const btn = document.getElementById("btn-carrito-flotante");
    const totalSpan = document.getElementById("total-carrito");

    totalSpan.textContent = total;

    if (total > 0) {
        btn.style.backgroundColor = "#28a745"; // verde
    } else {
        btn.style.backgroundColor = "#0080ff"; // azul
    }

    // Agregar animación "pop"
    btn.classList.remove("pop");      // reinicia animación si estaba activa
    void btn.offsetWidth;              // forzar reflow para reiniciar
    btn.classList.add("pop");         // aplica animación
}// FIN DE LA FUNCIÓN: actualizarCarritoFlotante

/* =================================================== */
/* MOSTRAR PRODUCTOS EN PANTALLA */
/* =================================================== */

function mostrarProductos() {

    const contenedor = document.querySelector(".contenedor-productos");

    productos.forEach(prod => {

        let especificaciones = "";

        if (prod.id === 1) {
            especificaciones = `
                <div class="especificaciones">
                    <p><strong>Precio:</strong> $${prod.precio}</p>
                    <p><strong>Marca:</strong> ${prod.marca}</p>
                    <p><strong>Nombre del modelo:</strong> ${prod.modelo}</p>
                    <p><strong>Tamaño de pantalla:</strong> ${prod.pantalla}</p>
                    <p><strong>Color:</strong> ${prod.color}</p>
                    <p><strong>Tamaño del disco duro:</strong> ${prod.disco}</p>
                    <p><strong>Modelo de CPU:</strong> ${prod.cpu}</p>
                    <p><strong>Tamaño de memoria RAM instalada:</strong> ${prod.ram}</p>
                    <p><strong>Sistema operativo:</strong> ${prod.sistema}</p>
                    <p><strong>Características especiales:</strong> ${prod.especiales}</p>
                    <p><strong>Descripción de la tarjeta gráfica:</strong> ${prod.grafica}</p>
                </div>
            `;
        }

        if (prod.id === 2) {
            especificaciones = `
                <div class="especificaciones">
                    <p><strong>Precio:</strong> $${prod.precio}</p>
                    <p><strong>Marca:</strong> ${prod.marca}</p>
                    <p><strong>Sistema operativo:</strong> ${prod.sistema}</p>
                    <p><strong>Tamaño de la memoria RAM instalada:</strong> ${prod.tamañoRam}</p>
                    <p><strong>Modelo del CPU:</strong> ${prod.modelo}</p>
                    <p><strong>Velocidad del CPU:</strong> ${prod.velocidad}</p>
                    <p><strong>Capacidad de almacenamiento de memoria:</strong> ${prod.capacidad}</p>
                    <p><strong>Tamaño de pantalla:</strong> ${prod.tamaño}</p>
                    <p><strong>Resolución:</strong> ${prod.resolucion}</p>
                    <p><strong>Velocidad de actualización:</strong> ${prod.velocidadact}</p>
                    <p><strong>Nombre del modelo:</strong> ${prod.nombremod}</p>
                </div>
            `;
        }
        
        if (prod.id === 3) {
            especificaciones = `
                <div class="especificaciones">
                    <p><strong>Precio:</strong> $${prod.precio}</p>
                    <p><strong>Marca:</strong> ${prod.marca}</p>
                    <p><strong>Dispositivos compatibles:</strong> ${prod.dispositivos}</p>
                    <p><strong>Tecnología de conectividad:</strong> ${prod.conectividad}</p>
                    <p><strong>Descripción del teclado:</strong> ${prod.descripcion}</p>
                    <p><strong>Usos Recomendados Para Producto:</strong> ${prod.recomendacion}</p>
                    <p><strong>Características especiales:</strong> ${prod.caracteristicas}</p>
                    <p><strong>Color:</strong> ${prod.color}</p>
                    <p><strong>Estilo:</strong> ${prod.estilo}</p>
                    <p><strong>Dimensiones del producto:</strong> ${prod.dimensiones}</p>
                    <p><strong>Material:</strong> ${prod.material}</p>
                </div>
            `;
        }

        if (prod.id === 4) {
            especificaciones = `
                <div class="especificaciones">
                    <p><strong>Precio:</strong> $${prod.precio}</p>
                    <p><strong>Marca:</strong> ${prod.marca}</p>
                    <p><strong>Color:</strong> ${prod.color}</p>
                    <p><strong>Tecnología de conectividad:</strong> ${prod.conectividad}</p>
                    <p><strong>Características especiales:</strong> ${prod.caracteristicas}</p>
                    <p><strong>Tecnología de detección de movimientoo:</strong> ${prod.deteccion}</p>
                </div>
            `;
        }

        contenedor.innerHTML += `
            <div class="producto">

                <h3 class="titulo-producto">${prod.nombre}</h3>

                <div class="producto-contenido">
                    <img src="${prod.imagen}" alt="${prod.nombre}">

                    <div class="info">
                        ${especificaciones}
                    </div>
                </div>

                <div class="barra-compra">

                    <!-- STOCK -->
                    <div class="fila-stock">
                        <span><strong>Stock:</strong></span>
                        <span class="stock-num" id="stock-${prod.id}">${prod.stock}</span>

                        <div class="acciones">
                            <div class="contador" data-id="${prod.id}" data-stock="${prod.stock}">
                                <button class="menos">-</button>
                                <span class="valor">1</span>
                                <button class="mas">+</button>
                            </div>

                            <button class="btn-agregar">AGREGAR</button>
                        </div>
                    </div>

                    <!-- EN CARRITO -->
                    <div class="fila-carrito">
                        <span><strong>En el carrito:</strong></span>
                        <span class="carrito-num" id="carrito-${prod.id}">0</span>

                        <button class="btn-eliminar">ELIMINAR</button>
                    </div>
                </div>
            </div>
        `;
    });
}// FIN DE LA FUNCIÓN: mostrarProductos 

/* =================================================== */
/* INICIALIZACIÓN DE LA TIENDA */
/* =================================================== */

mostrarProductos(); // Mostrar productos al cargar

// Aplicar colores iniciales
document.querySelectorAll(".producto").forEach(producto => {
    actualizarColores(producto);
});

// Ajustar altura dinámica de productos
document.querySelectorAll(".producto").forEach(producto => {
    const barra = producto.querySelector(".barra-compra");
    const titulo = producto.querySelector(".titulo-producto");
    const contenido = producto.querySelector(".producto-contenido");

    // Altura total del contenido (título + contenido)
    const alturaContenido = titulo.offsetHeight + contenido.offsetHeight + 45; // +45 por padding de .producto

    // Ajustamos la altura del producto
    producto.style.height = `${alturaContenido}px`;

    // La barra se mantiene fuera del contenedor y se ve pegada
    barra.style.marginTop = "0";
});



/* =================================================== */
/* FUNCIONES: "mostrarCarrito" Y "generarFactura" */
/* =================================================== */

// Mostrar productos en el carrito
function mostrarCarrito() {
    const contenedor = document.getElementById("productos-carrito");
    contenedor.innerHTML = ""; // limpiar

    let totalGeneral = 0;

    productos.forEach(prod => {
        const cantidad = parseInt(document.getElementById(`carrito-${prod.id}`).textContent);

        if (cantidad > 0) {
            const totalProducto = (prod.precio * cantidad).toFixed(2);
            totalGeneral += parseFloat(totalProducto);

            const divProd = document.createElement("div");

            // Crear subcontenedor izquierdo (nombre, cantidad, precio unitario)
            const izquierda = document.createElement("div");
            izquierda.classList.add("linea-izquierda");
            izquierda.innerHTML = `<span>${prod.nombre}:</span><span>${cantidad} ×</span><span>$${prod.precio}</span>`;

            // Crear span derecho (precio total)
            const derecha = document.createElement("span");
            derecha.textContent = `$${totalProducto}`;

            // Agregar al div del producto
            divProd.appendChild(izquierda);
            divProd.appendChild(derecha);

            contenedor.appendChild(divProd);
        }
    });

    document.getElementById("total-general").innerHTML = `
    <span>Total:</span> <span class="valor-total">$${totalGeneral.toFixed(2)}</span>
    `;
}// FIN DE LA FUNCIÓN: mostrarCarrito

function generarFactura(carritoComprado) {
    // Crear overlay independiente
    const overlay = document.createElement("div");
    overlay.id = "overlay-factura";
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.05)";
    overlay.style.display = "flex";
    overlay.style.flexDirection = "column";
    overlay.style.alignItems = "center";
    overlay.style.paddingTop = "40px";
    overlay.style.zIndex = "999";

    // Contenedor de factura
    const factura = document.createElement("div");
    factura.classList.add("factura-digital"); 
    // Los estilos de width, padding, border y background ya están en CSS
    // Solo se deja lo que sea dinámico o extra que CSS no maneja:
    factura.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)";
    factura.style.marginBottom = "10px";

    // Encabezado
    const fecha = new Date();
    factura.innerHTML = `
        <div class="factura-header">
            <h2>TIENDA DE ELECTRÓNICOS</h2>
            <br>
            <p>${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()}</p>
            <br>
        </div>
    `;

    // Productos comprados
    let subtotal = 0;
    carritoComprado.forEach(prod => {
        const totalProducto = (prod.precio * prod.cantidad).toFixed(2);
        subtotal += parseFloat(totalProducto);

        const linea = document.createElement("div");
        linea.classList.add("factura-linea");
        linea.innerHTML = `
            <span>${prod.nombre} (${prod.cantidad} × $${prod.precio.toFixed(2)})</span>
            <span>$${totalProducto}</span>
        `;
        factura.appendChild(linea);
    });

    const iva = subtotal * 0.13;
    const totalFinal = subtotal + iva;

    // Subtotal
    const divSubtotal = document.createElement("div");
    divSubtotal.classList.add("factura-resumen", "subtotal");  // <-- línea dashed solo aquí
    divSubtotal.innerHTML = `<span>Subtotal:</span><span>$${subtotal.toFixed(2)}</span>`;
    factura.appendChild(divSubtotal);

    // IVA
    const divIVA = document.createElement("div");
    divIVA.classList.add("factura-resumen");  // sin dashed
    divIVA.innerHTML = `<span>IVA 13%:</span><span>$${iva.toFixed(2)}</span>`;
    factura.appendChild(divIVA);

    // Total
    const divTotal = document.createElement("div");
    divTotal.classList.add("factura-resumen", "total"); // negrita, sin dashed
    divTotal.innerHTML = `<span>Total:</span><span>$${totalFinal.toFixed(2)}</span>`;
    factura.appendChild(divTotal);

    // Pie de factura
    const footer = document.createElement("div");
    footer.classList.add("factura-footer");   // <-- aplicamos la clase CSS
    footer.innerHTML = `<p>¡Gracias por su compra! Vuelva pronto. :)</p>`;
    factura.appendChild(footer);

    overlay.appendChild(factura);

    // Botón regresar debajo de la factura
    const btnRegresar = document.createElement("button");
    btnRegresar.textContent = "Regresar al menú principal";
    btnRegresar.classList.add("btn-regresar"); // <-- aplica los estilos del CSS
    overlay.appendChild(btnRegresar);

    btnRegresar.addEventListener("click", () => {
        const modalConfirm = document.createElement("div");
        modalConfirm.classList.add("modal-confirm"); // <-- aplicamos la clase CSS
        modalConfirm.innerHTML = `
            <p>¿Está seguro que desea regresar al menú principal?</p>
            <button id="aceptar">Aceptar</button>
            <button id="cancelar">Cancelar</button>
        `;
        document.body.appendChild(modalConfirm);

    modalConfirm.querySelector("#aceptar").addEventListener("click", () => {

        modalConfirm.remove();
        overlay.remove();

        const contenedor = document.querySelector(".contenedor-productos");
        contenedor.style.display = "grid";
        contenedor.innerHTML = "";
        mostrarProductos();

        // Primero ajustamos stock
        document.querySelectorAll(".producto").forEach(producto => {

            const nombreProducto = producto.querySelector(".titulo-producto").textContent;
            const stockSpan = producto.querySelector(".stock-num");
            const carritoSpan = producto.querySelector(".carrito-num");

            const comprado = carritoComprado.find(p => p.nombre === nombreProducto);

            if (comprado) {
                let stockActual = parseInt(stockSpan.textContent);
                stockSpan.textContent = stockActual - comprado.cantidad;
            }

            carritoSpan.textContent = 0;
            actualizarColores(producto);
        });

        // Luego recalculamos altura DESPUÉS de que el DOM esté listo
        setTimeout(() => {
            document.querySelectorAll(".producto").forEach(producto => {

                const barra = producto.querySelector(".barra-compra");
                const titulo = producto.querySelector(".titulo-producto");
                const contenido = producto.querySelector(".producto-contenido");

                const alturaContenido = titulo.offsetHeight + contenido.offsetHeight + 45;
                producto.style.height = `${alturaContenido}px`;
                barra.style.marginTop = "0";
            });
        }, 0);

        carritoComprado.length = 0;

        const btnFlotante = document.getElementById("btn-carrito-flotante");
        btnFlotante.style.display = "block";
        actualizarCarritoFlotante();
    });

        modalConfirm.querySelector("#cancelar").addEventListener("click", () => {
            modalConfirm.remove(); // solo cierra el modal
        });
    });

    // Agregar overlay al body
    document.body.appendChild(overlay);

    // Ocultar productos mientras se muestra la factura
    document.querySelector(".contenedor-productos").style.display = "none";
}// FIN DE LA FUNCIÓN: generarFactura

/* ========================================================= */
/*   ABRIR CARRITO (BOTÓN FLOTANTE)                          */                               
/* ========================================================= */

// Abrir modal al presionar el botón flotante
document.getElementById("btn-carrito-flotante").addEventListener("click", () => {
    // Contar total de productos en el carrito
    let totalCarrito = 0;
    productos.forEach(prod => {
        totalCarrito += parseInt(document.getElementById(`carrito-${prod.id}`).textContent);
    });

    if (totalCarrito === 0) {
        alert("No hay productos en el carrito.");
        return; // no abrir modal
    }

    // Si hay productos, mostrar carrito
    mostrarCarrito();
    document.getElementById("modal-carrito").classList.remove("oculto");
});// FIN DE: btn-carrito-flotante

/* =============================================================== */
/*   EVENTOS DEL MODAL: CIERRE, CIERRE DENTRO Y FUERA DEL CUADRO                         */                               
/* =============================================================== */

// Cerrar: cierra el modal
document.getElementById("btn-cerrar").addEventListener("click", () => {
    document.getElementById("modal-carrito").classList.add("oculto");
});// FIN DE: cierra el modal

// Evitar que click dentro del cuadro cierre el modal
document.querySelector(".modal-contenido").addEventListener("click", (e) => {
    e.stopPropagation();
});// FIN DE: .modal-contenido

// Cerrar modal si se hace click fuera del cuadro
document.getElementById("modal-carrito").addEventListener("click", () => {
    document.getElementById("modal-carrito").classList.add("oculto");
});// FIN DE: modal-carrito

/* ========================================================= */
/*  BOTÓN FINALIZAR COMPRA: FACTURACIÓN                         */                               
/* ========================================================= */

// Finalizar compra con factura estilo supermercado
document.getElementById("btn-finalizar").addEventListener("click", () => {
    const confirmar = confirm("¿Deseas finalizar la compra?");
    if (!confirmar) return;

    // Guardar productos comprados
    const carritoComprado = productos.map(prod => {
        const cantidad = parseInt(document.getElementById(`carrito-${prod.id}`).textContent);
        return { ...prod, cantidad };
    }).filter(prod => prod.cantidad > 0);

    if (carritoComprado.length === 0) {
        alert("No hay productos en el carrito.");
        return;
    }

    // Cerrar modal
    document.getElementById("modal-carrito").classList.add("oculto");

    // Ocultar botón flotante del carrito
    document.getElementById("btn-carrito-flotante").style.display = "none";

    // Vaciar productos de la página
    const contenedorProductos = document.querySelector(".contenedor-productos");
    contenedorProductos.innerHTML = "";

    // Generar factura
    generarFactura(carritoComprado);
});// FIN DE: btn-finalizar