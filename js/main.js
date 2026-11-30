// Definición de la clase Producto (molde para los artículos de la tienda)
class Producto {
    constructor(id, nombre, precio, categoria, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }

    // Calcula y devuelve el precio con IVA (21%)
    calcularPrecioConIva() {
        return this.precio * 1.21;
    }

    // Modifica el precio aplicando un porcentaje de descuento
    aplicarDescuento(porcentaje) {
        const descuento = (this.precio * porcentaje) / 100;
        this.precio = this.precio - descuento;
    }

    // Descuenta unidades del stock si hay disponibilidad
    vender(cantidad) {
        if (cantidad > 0 && this.stock >= cantidad) {
            this.stock = this.stock - cantidad;
            return true;
        } else {
            return false;
        }
    }

    // Devuelve los datos del producto formateados para mostrar
    obtenerInfo() {
        return (
            "ID: " + this.id +
            " | " + this.nombre +
            " (" + this.categoria + ")" +
            " - Precio: $" + this.precio +
            " (c/IVA: $" + this.calcularPrecioConIva() + ")" +
            " - Stock: " + this.stock
        );
    }
}

// Instanciación de objetos usando el operador new
const producto1 = new Producto(1, "Teclado", 25000, "Periféricos", 10);
const producto2 = new Producto(2, "Mouse", 15000, "Periféricos", 15);
const producto3 = new Producto(3, "Monitor", 120000, "Pantallas", 5);
const producto4 = new Producto(4, "Auriculares", 40000, "Audio", 8);
const producto5 = new Producto(5, "Webcam", 30000, "Video", 6);

// Arrays principales del simulador
const catalogoProductos = [producto1, producto2, producto3, producto4, producto5];
const carritoCompras = [];

// Recorre el array de objetos y muestra cada instancia en consola
function mostrarCatalogo(lista, titulo) {
    console.log("=== " + titulo + " ===");
    for (const producto of lista) {
        console.log(producto.obtenerInfo());
    }
}

// Busca un objeto Producto por su nombre comparando en minúsculas
function buscarProductoPorNombre(lista, nombreBuscado) {
    const nombreNormalizado = nombreBuscado.toLowerCase();

    for (const producto of lista) {
        if (producto.nombre.toLowerCase() === nombreNormalizado) {
            return producto;
        }
    }

    return null;
}

// Permite crear una nueva instancia de Producto y sumarla al catálogo
function agregarProductoAlCatalogo(lista) {
    const respuesta = prompt("¿Querés cargar un nuevo producto al catálogo? (si / no)");

    if (respuesta !== null && respuesta.toLowerCase() === "si") {
        const nombre = prompt("Ingresá el nombre del nuevo producto:");
        const precio = parseFloat(prompt("Ingresá el precio sin IVA:"));
        const categoria = prompt("Ingresá la categoría:");
        const stock = parseInt(prompt("Ingresá el stock inicial:"));

        if (nombre !== null && nombre !== "" && !isNaN(precio) && precio > 0 && categoria !== null && categoria !== "" && !isNaN(stock) && stock >= 0) {
            const nuevoId = lista.length + 1;
            const nuevoProducto = new Producto(nuevoId, nombre, precio, categoria, stock);
            lista.push(nuevoProducto);

            console.log("Nuevo producto instanciado y agregado:");
            console.log(nuevoProducto.obtenerInfo());
            alert("Producto '" + nuevoProducto.nombre + "' agregado correctamente.");
        } else {
            alert("Datos inválidos. No se pudo crear el producto.");
        }
    }
}

// Permite aplicar un descuento a un producto existente usando su método de instancia
function gestionarDescuento(lista) {
    const respuesta = prompt("¿Querés aplicar un descuento a algún producto del catálogo? (si / no)");

    if (respuesta !== null && respuesta.toLowerCase() === "si") {
        const nombreBuscado = prompt("Escribí el nombre del producto al que querés aplicar descuento:");

        if (nombreBuscado !== null && nombreBuscado !== "") {
            const productoEncontrado = buscarProductoPorNombre(lista, nombreBuscado);

            if (productoEncontrado !== null) {
                const porcentaje = parseFloat(prompt("Ingresá el porcentaje de descuento (ej: 10):"));

                if (!isNaN(porcentaje) && porcentaje > 0 && porcentaje < 100) {
                    productoEncontrado.aplicarDescuento(porcentaje);
                    console.log("Descuento aplicado al producto:");
                    console.log(productoEncontrado.obtenerInfo());
                    alert(
                        "Se aplicó un " + porcentaje + "% de descuento a " + productoEncontrado.nombre +
                        ".\nNuevo precio sin IVA: $" + productoEncontrado.precio
                    );
                } else {
                    alert("Porcentaje inválido.");
                }
            } else {
                alert("No se encontró ese producto en el catálogo.");
            }
        }
    }
}

// Simula la compra descontando stock mediante el método vender()
function simularCompra(listaCatalogo, listaCarrito) {
    let continuar = "si";

    while (continuar === "si") {
        const nombreSeleccionado = prompt(
            "Escribí el nombre del producto que querés comprar (revisá el catálogo en consola):"
        );

        if (nombreSeleccionado !== null && nombreSeleccionado !== "") {
            const productoEncontrado = buscarProductoPorNombre(listaCatalogo, nombreSeleccionado);

            if (productoEncontrado !== null) {
                const cantidad = parseInt(
                    prompt("Stock disponible de " + productoEncontrado.nombre + ": " + productoEncontrado.stock + "\n¿Cuántas unidades querés comprar?")
                );

                if (!isNaN(cantidad) && cantidad > 0) {
                    const ventaExitosa = productoEncontrado.vender(cantidad);

                    if (ventaExitosa) {
                        const subtotalConIva = productoEncontrado.calcularPrecioConIva() * cantidad;

                        // Guardamos un objeto literal con el detalle del ítem comprado
                        const itemCarrito = {
                            nombre: productoEncontrado.nombre,
                            cantidad: cantidad,
                            subtotal: subtotalConIva
                        };

                        listaCarrito.push(itemCarrito);
                        console.log("Venta registrada: " + cantidad + "x " + productoEncontrado.nombre + " | Stock restante: " + productoEncontrado.stock);
                        alert("Agregaste " + cantidad + " unidad(es) de " + productoEncontrado.nombre + " al carrito.");
                    } else {
                        alert("No hay stock suficiente. Stock disponible: " + productoEncontrado.stock);
                    }
                } else {
                    alert("Ingresá una cantidad válida mayor a 0.");
                }
            } else {
                alert("El producto ingresado no existe en el catálogo.");
            }
        }

        const respuesta = prompt("¿Querés comprar otro producto? (si / no)");
        if (respuesta !== null) {
            continuar = respuesta.toLowerCase();
        } else {
            continuar = "no";
        }
    }
}

// Función flecha para calcular y mostrar el resumen final de la compra
const mostrarResumenCompra = (listaCarrito) => {
    if (listaCarrito.length === 0) {
        console.log("No se realizaron compras.");
        alert("Finalizaste sin productos en el carrito.");
    } else {
        let totalGeneral = 0;
        let detalleTexto = "";

        console.log("=== Resumen de Compra ===");
        for (const item of listaCarrito) {
            totalGeneral = totalGeneral + item.subtotal;
            const linea = item.nombre + " x" + item.cantidad + " - Subtotal c/IVA: $" + item.subtotal;
            console.log(linea);
            detalleTexto = detalleTexto + linea + "\n";
        }

        console.log("Total a pagar (IVA incluido): $" + totalGeneral);
        alert("Compra finalizada:\n\n" + detalleTexto + "\nTotal a pagar (c/IVA): $" + totalGeneral);
    }
};

// Función principal que inicia todo el flujo del simulador
function iniciarSimulador() {
    alert("Bienvenido al Simulador de Tienda - Pre-entrega 5");

    // 1. Verificación inicial de instancias y métodos en consola
    mostrarCatalogo(catalogoProductos, "Catálogo Inicial de Productos");

    // 2. Alta opcional de una nueva instancia de Producto
    agregarProductoAlCatalogo(catalogoProductos);

    // 3. Aplicación opcional de descuento mediante método de instancia
    gestionarDescuento(catalogoProductos);

    // 4. Proceso de compra actualizando el stock de los objetos
    simularCompra(catalogoProductos, carritoCompras);

    // 5. Reporte final de compra y estado actualizado del stock
    mostrarResumenCompra(carritoCompras);
    mostrarCatalogo(catalogoProductos, "Catálogo Final (Stock Actualizado)");
}

// Ejecución del simulador
iniciarSimulador();