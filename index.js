let precio = 900000;
let cantidad = 0;

const precioSpan = document.querySelector("#precio")
const cantidadSpan = document.querySelector("#cantidad")
const totalSpan = document.querySelector("#total")


precioSpan.textContent = precio;
cantidadSpan.textContent = cantidad;
totalSpan.textContent = 888880;

actualizarTotal();

document.querySelector("#Btn_sumar").onclick = incrementar ;
document.querySelector("#Btn_restar").onclick = decrementar ;

function actualizarTotal() {
    const total = precio * cantidad;
    totalSpan.textContent = total ;
}

function incrementar() {
    cantidad = cantidad + 1;
    cantidadSpan.textContent = cantidad;
    actualizarTotal();
}

function decrementar () {
    if (cantidad > 0) {
        cantidad = cantidad - 1;
        cantidadSpan.textContent = cantidad ;
        actualizarTotal();
    }
}