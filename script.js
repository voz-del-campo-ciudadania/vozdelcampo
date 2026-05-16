// =========================================
// ELEMENTOS DEL DOM
// =========================================
const botonIniciar = document.getElementById("iniciarHistoria");
const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");
const volverInicio = document.getElementById("volverInicio");
const reiniciarHistoria = document.getElementById("reiniciarHistoria");

const paginas = document.querySelectorAll(".pagina");
const audio = document.getElementById("audioCampo");

let paginaActual = 0;


// =========================================
// MOSTRAR PÁGINA
// =========================================
function mostrarPagina(index) {
    paginas.forEach(pagina => pagina.classList.remove("active"));

    if (paginas[index]) {
        paginas[index].classList.add("active");
    }
}


// =========================================
// INICIAR HISTORIA
// =========================================
if (botonIniciar) {
    botonIniciar.addEventListener("click", () => {
        document.body.classList.remove("portada-activa", "creditos-activos");
        document.body.classList.add("historia-activa");

        paginaActual = 0;
        mostrarPagina(paginaActual);

        if (audio) {
            audio.volume = 0.4;
            audio.play().catch(() => {}); // evita errores de autoplay
        }
    });
}


// =========================================
// SIGUIENTE
// =========================================
if (siguiente) {
    siguiente.addEventListener("click", () => {
        if (paginaActual < paginas.length - 1) {
            paginaActual++;
            mostrarPagina(paginaActual);
        } else {
            document.body.classList.add("creditos-activos");

            if (audio) {
                audio.pause();
            }
        }
    });
}


// =========================================
// ANTERIOR
// =========================================
if (anterior) {
    anterior.addEventListener("click", () => {
        if (paginaActual > 0) {
            paginaActual--;
            mostrarPagina(paginaActual);
        }
    });
}


// =========================================
// VOLVER AL INICIO
// =========================================
if (volverInicio) {
    volverInicio.addEventListener("click", () => {
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }

        document.body.classList.remove("historia-activa", "creditos-activos");
        document.body.classList.add("portada-activa");

        paginas.forEach(pagina => pagina.classList.remove("active"));

        paginaActual = 0;
    });
}


// =========================================
// VOLVER A VER (DESDE CRÉDITOS)
// =========================================
if (reiniciarHistoria) {
    reiniciarHistoria.addEventListener("click", () => {
        // Reset clases
        document.body.classList.remove("creditos-activos", "historia-activa");
        document.body.classList.add("portada-activa");

        // Limpiar páginas
        paginas.forEach(pagina => pagina.classList.remove("active"));

        // Reiniciar contador
        paginaActual = 0;

        // Reiniciar audio
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
    });
}