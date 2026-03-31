const cuadricula = document.getElementById("cuadricula");
const textoEstado = document.getElementById("estado");

const TAMANIO = 10;
let celdas = [];

function crearCuadricula() {
    for (let fila = 0; fila < TAMANIO; fila++) {
        celdas[fila] = [];

        for (let columna = 0; columna < TAMANIO; columna++) {
            const div = document.createElement("div");
            div.classList.add("celda");

            div.dataset.fila = fila;
            div.dataset.columna = columna;

            div.addEventListener("click", manejarClick);

            cuadricula.appendChild(div);
            celdas[fila][columna] = div;
        }
    }
}

function pintarCelda(fila, columna) {
    if (fila < 0 || columna < 0 || fila >= TAMANIO || columna >= TAMANIO) return;

    celdas[fila][columna].classList.add("pintada");
}

function manejarClick(e) {
    const fila = parseInt(e.target.dataset.fila);
    const columna = parseInt(e.target.dataset.columna);

    pintarCelda(fila, columna);    // Celda clickeada

    // Vecinos 
    pintarCelda(fila - 1, columna); // arriba
    pintarCelda(fila + 1, columna); // abajo
    pintarCelda(fila, columna - 1); // izquierda
    pintarCelda(fila, columna + 1); // derecha

    // diagonales
    pintarCelda(fila - 1, columna - 1); //diagonal negativa arriba
    pintarCelda(fila - 1, columna + 1); //diagonal negativa abajo
    pintarCelda(fila + 1, columna - 1); //diagonal positiva arriba
    pintarCelda(fila + 1, columna + 1); //diagonal positivca negativa

    actualizarEstado();
    
    if (typeof guardarDesdeHTML === "function") {
        guardarDesdeHTML();
    }
}

function actualizarEstado() {
    const pintadas = document.querySelectorAll(".pintada").length;
     textoEstado.textContent = `Celdas pintadas: ${pintadas} / ${TAMANIO * TAMANIO}`;

    if (pintadas === TAMANIO * TAMANIO) {
        setTimeout(() => {
            alert("¡Ganaste!");
        }, 100);
    }
}

function obtenerEstadoActual() {
    const celdasPintadas = [];

    for (let fila = 0; fila < TAMANIO; fila++) {
        for (let columna = 0; columna < TAMANIO; columna++) {
            if (celdas[fila][columna].classList.contains("pintada")) {
                celdasPintadas.push({ fila, columna });
            }
        }
    }
    return {
        tamanio: TAMANIO,
        celdasPintadas: celdasPintadas
    };
}

function reiniciarTableroVisual() {
    for (let fila = 0; fila < TAMANIO; fila++) {
        for (let columna = 0; columna < TAMANIO; columna++) {
            celdas[fila][columna].classList.remove("pintada");
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    crearCuadricula();
    actualizarEstado();
});
