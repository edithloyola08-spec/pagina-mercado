function calcularCloro(){
    let litros = Number(document.getElementById("litros").value);
    let ppm = Number(document.getElementById("zona").value);

    // Validación de entrada
    if(litros <= 0 || isNaN(litros)){
        document.getElementById("resultado").innerHTML = `
            <div class="alert alert-danger">
                Ingrese una cantidad válida de litros.
            </div>
        `;
        return;
    }

    // FÓRMULA CORREGIDA: Multiplica por 1000 para pasar de litros a mililitros
    // (ppm * litros / 50000) * 1000  =>  Simplificado queda entre 50
    let cloro = (ppm * litros) / 50;

    // Asignación de textos y tiempos específicos según la zona
    let zonaTexto = "";
    let tiempoContacto = "5 - 10 minutos";

    if(ppm == 50){
        zonaTexto = "Verduras, frutas y hortalizas";
        tiempoContacto = "3 - 5 minutos (requiere enjuague posterior)";
    }
    else if(ppm == 100){
        zonaTexto = "Vajilla y cubiertos (Puestos de comida)";
    }
    else if(ppm == 200){
        zonaTexto = "Mesas, cuchillos, vitrinas y cámaras";
    }
    else if(ppm == 500){
        zonaTexto = "Pisos, pasadizos comunes y zonas de descarga";
    }
    else {
        zonaTexto = "Baños públicos y contenedores de basura";
    }

    // Renderizado del resultado en el HTML
    document.getElementById("resultado").innerHTML = `
        <div class="resultado-cloro alert alert-success">
            <h4 class="alert-heading mb-3">✨ Solución Preparada</h4>
            
            <p class="mb-2">📍 <b>Zona:</b><br>${zonaTexto}</p>
            <p class="mb-2">💧 <b>Agua:</b><br>${litros} litros</p>
            <p class="mb-2">🧪 <b>Concentración deseada:</b><br>${ppm} ppm</p>
            
            <hr>
            
            <p class="mb-3 fs-5">🧴 <b>Lejía al 5% requerida:</b><br>
                <span class="badge bg-primary fs-5">${cloro.toFixed(1)} mL</span>
            </p>
            
            <p class="mb-0 text-muted">⏱ <b>Tiempo de contacto:</b><br>${tiempoContacto}</p>
        </div>
    `;
}

function actualizarTemperatura() {
    // 1. Obtener los elementos y el valor actual de la barra
    let tempInput = document.getElementById("temperatura");
    let tempValue = Number(tempInput.value);
    
    let txtValor = document.getElementById("valorTemperatura");
    let contenedorEstado = document.getElementById("estadoTemperatura");

    // 2. Pintar el número en pantalla
    txtValor.innerText = tempValue;

    // 3. Variables para almacenar los cambios dinámicos
    let mensaje = "";
    let claseBootstrap = "";
    let colorTexto = "";

    // 4. Lógica de rangos de temperatura y frases detalladas
    if (tempValue <= -18) {
        colorTexto = "#0056b3"; // Azul oscuro
        claseBootstrap = "alert-primary";
        mensaje = `<strong>❄️ Congelación óptima (-18°C o menos)</strong><br>
                   Ideal para almacenamiento prolongado de carnes y pescados. Las bacterias están totalmente inactivas.`;
    } 
    else if (tempValue > -18 && tempValue < 0) {
        colorTexto = "#0ea5e9"; // Celeste
        claseBootstrap = "alert-info";
        mensaje = `<strong>🧊 Congelación moderada (${tempValue}°C)</strong><br>
                   Los alimentos se mantienen congelados, pero intente mantener la cámara a -18°C para evitar cristales de hielo pesados.`;
    } 
    else if (tempValue >= 0 && tempValue <= 4) {
        colorTexto = "#198754"; // Verde
        claseBootstrap = "alert-success";
        mensaje = `<strong>🟢 Temperatura segura (0°C a 4°C)</strong><br>
                   Zona perfecta para mostradores de carne fresca, pollo y lácteos del mercado. El crecimiento bacteriano es casi nulo.`;
    } 
    else if (tempValue >= 5 && tempValue <= 9) {
        colorTexto = "#ffc107"; // Amarillo
        claseBootstrap = "alert-warning";
        mensaje = `<strong>🟡 Riesgo moderado (${tempValue}°C)</strong><br>
                   Alerta. Las bacterias empiezan a despertar lentamente. Reduzca el tiempo de exposición de las carnes o revise los motores de las vitrinas.`;
    } 
    else if (tempValue >= 10 && tempValue <= 21) {
        colorTexto = "#fd7e14"; // Naranja
        claseBootstrap = "alert-warning";
        mensaje = `<strong>🟠 Zona peligrosa inicial (${tempValue}°C)</strong><br>
                   ¡Peligro! Las carnes y lácteos NO deben pasar más de 2 horas a esta temperatura o empezarán a descomponerse rápidamente.`;
    } 
    else {
        colorTexto = "#dc3545"; // Rojo
        claseBootstrap = "alert-danger";
        mensaje = `<strong>🔴 ¡ZONA DE MAXIMO PELIGRO! (${tempValue}°C)</strong><br>
                   Multiplicación bacteriana crítica. Las bacterias se duplican cada 20 minutos. Los productos perecederos corren riesgo inminente de putrefacción.`;
    }

    // 5. Aplicar los cambios visuales en tiempo real
    txtValor.style.color = colorTexto;
    
    // Limpiamos las clases de alerta previas antes de poner la nueva
    contenedorEstado.className = `alert ${claseBootstrap} text-center mt-4 shadow-sm`;
    contenedorEstado.innerHTML = mensaje;
}

// VARIABLES INTERNAS DEL DESAFÍO
let juegoOrden = 1;
let juegoContador = 20;
let juegoTiempoIntervalo;

function inicializarDesafioLavado() {
    const contenedor = document.getElementById("pasosLavado");
    const txtContador = document.getElementById("contador");
    const txtMensaje = document.getElementById("mensajeLavado");
    const btnReset = document.getElementById("btnReiniciar");
    
    // Nuevos elementos de control
    const pantallaInicio = document.getElementById("pantallaInicio");
    const btnIniciarJuego = document.getElementById("btnIniciarJuego");
    const panelControl = document.getElementById("panelControl");

    if (!contenedor || !btnIniciarJuego) return;

    function comenzarJuego() {
        // 1. Ocultar pantalla de inicio y mostrar el juego
        pantallaInicio.classList.add("d-none");
        contenedor.classList.remove("d-none");
        panelControl.classList.remove("d-none");

        // 2. Limpiar estados de intentos anteriores
        clearInterval(juegoTiempoIntervalo);
        juegoOrden = 1;
        juegoContador = 20;
        
        txtContador.innerText = juegoContador;
        txtMensaje.innerHTML = "";
        btnReset.classList.add("d-none");

        // 3. Barajar los botones de forma aleatoria
        const botonesArray = Array.from(contenedor.children);
        botonesArray.sort(() => Math.random() - 0.5);
        botonesArray.forEach(col => contenedor.appendChild(col));

        // 4. Restaurar los estilos iniciales de los botones
        const todosLosBotones = contenedor.querySelectorAll(".paso");
        todosLosBotones.forEach(btn => {
            btn.disabled = false;
            btn.className = "paso btn btn-outline-success w-100 py-3";
        });

        // 5. Iniciar la cuenta regresiva del reloj
        juegoTiempoIntervalo = setInterval(() => {
            juegoContador--;
            txtContador.innerText = juegoContador;

            if (juegoContador <= 0) {
                terminarJuego(false, "⏰ ¡Tiempo terminado! El lavado de manos debe hacerse a tiempo. ¡Inténtalo otra vez!");
            }
        }, 1000);
    }

    function terminarJuego(esVictoria, mensaje) {
        clearInterval(juegoTiempoIntervalo);
        
        const claseAlerta = esVictoria ? "alert-success" : "alert-danger";
        txtMensaje.innerHTML = `
            <div class="alert ${claseAlerta} shadow-sm border-0 mt-3">
                ${mensaje}
            </div>
        `;

        // Bloquear botones al finalizar
        contenedor.querySelectorAll(".paso").forEach(btn => btn.disabled = true);
        btnReset.classList.remove("d-none");
    }

    // CONTROL DE CLICS EN LOS PASOS
    contenedor.addEventListener("click", (evento) => {
        const boton = evento.target.closest(".paso");
        if (!boton || boton.disabled) return;

        const pasoSeleccionado = Number(boton.dataset.paso);

        if (pasoSeleccionado === juegoOrden) {
            // Acierto
            boton.classList.remove("btn-outline-success");
            boton.classList.add("btn-success");
            boton.disabled = true;
            juegoOrden++;

            if (juegoOrden === 6) {
                terminarJuego(true, "🎉 ¡Excelente! Lavado de manos completado de forma impecable. ¡Inocuidad garantizada!");
            }
        } else {
            // Error
            terminarJuego(false, "⚠️ ¡Orden incorrecto! Recuerda la secuencia lógica de higiene. Inténtalo de nuevo.");
        }
    });

    // Enlazar los eventos a los botones de inicio y reinicio
    btnIniciarJuego.addEventListener("click", comenzarJuego);
    btnReset.addEventListener("click", comenzarJuego);
}

// Ejecución segura al cargar el documento HTML
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarDesafioLavado);
} else {
    inicializarDesafioLavado();
}


// CONTROL DE NAVEGACIÓN DE LA TRIVIA
let preguntaActual = 1;
const totalPreguntas = 5;

function navegarPregunta(direccion) {
    // 1. Ocultar bloque de pregunta actual
    document.getElementById(`preg${preguntaActual}`).classList.add("d-none");
    
    // 2. Calcular nueva posición
    preguntaActual += direccion;
    
    // 3. Mostrar el nuevo bloque de pregunta
    document.getElementById(`preg${preguntaActual}`).classList.remove("d-none");
    
    // 4. Actualizar barra de progreso visual
    const porcentaje = (preguntaActual / totalPreguntas) * 100;
    document.getElementById("progresoTrivia").style.width = `${porcentaje}%`;

    // 5. Controlar la visibilidad de los botones de control
    document.getElementById("btnAnterior").classList.toggle("d-none", preguntaActual === 1);
    document.getElementById("btnSiguiente").classList.toggle("d-none", preguntaActual === totalPreguntas);
    document.getElementById("btnEvaluar").classList.toggle("d-none", preguntaActual !== totalPreguntas);
}

// EVALUACIÓN GENERAL DE RESPUESTAS
function evaluarTrivia() {
    let puntos = 0;
    let seleccionadas = document.querySelectorAll("#quiz input:checked");

    // Validación elemental: Comprobar que respondió todas las preguntas
    if (seleccionadas.length < totalPreguntas) {
        document.getElementById("resultadoTrivia").innerHTML = `
            <div class="alert alert-warning border-0 shadow-sm text-center">
                ⚠️ <b>Por favor, responda todas las preguntas</b> antes de solicitar su evaluación.
            </div>
        `;
        return;
    }

    // Calcular el puntaje sumando los valores de los inputs elegidos
    seleccionadas.forEach(function(radio) {
        puntos += Number(radio.value);
    });

    let nivel = "";
    let mensaje = "";
    let colorClase = "";

    // Determinar niveles de rango según las respuestas correctas
    if (puntos === 5) {
        nivel = "🟢 ÓPTIMO";
        colorClase = "alert-success";
        mensaje = "🥇 ¡Impecable! Tienes un conocimiento perfecto de las normas de inocuidad. Listo para liderar la sección de carnes.";
    } else if (puntos === 4) {
        nivel = "🟡 ACEPTABLE";
        colorClase = "alert-info";
        mensaje = "👍 Excelente manejo operativo de las prácticas higiénicas. Solo vigila los pequeños detalles cotidianos.";
    } else if (puntos >= 2 && puntos <= 3) {
        nivel = "🟠 DEFICIENTE";
        colorClase = "alert-warning";
        mensaje = "⚠️ Se recomienda revisar urgentemente los manuales sanitarios. Hay conceptos de contaminación cruzada que ponen en riesgo el puesto.";
    } else {
        nivel = "🔴 CRÍTICO";
        colorClase = "alert-danger";
        mensaje = "🚨 Riesgo Sanitario Inminente. Se requiere capacitación inmediata en inocuidad alimentaria y control de temperaturas básicas.";
    }

    // Imprimir el panel de resultados de forma atractiva en la interfaz
    document.getElementById("resultadoTrivia").innerHTML = `
        <div class="alert ${colorClase} border-0 shadow-sm p-4 text-center mt-4">
            <h3 class="alert-heading mb-2">Diagnóstico Oficial: ${nivel}</h3>
            <p class="fs-4 mb-2">Puntaje obtenido: <b>${puntos} de ${totalPreguntas} correctas</b></p>
            <p class="mb-3 text-secondary">${mensaje}</p>
            <hr>
            <button type="button" class="btn btn-sm btn-dark px-3" onclick="reiniciarTrivia()">🔄 Volver a intentar</button>
        </div>
    `;

    // Desplazar la pantalla suavemente hacia el cuadro de resultados
    document.getElementById("resultadoTrivia").scrollIntoView({ behavior: 'smooth' });
}

// FUNCIÓN PARA VOLVER A EMPEZAR EL EXAMEN
function reiniciarTrivia() {
    // 1. Limpiar las respuestas marcadas en el formulario
    document.getElementById("quiz").reset();
    document.getElementById("resultadoTrivia").innerHTML = "";

    // 2. Regresar visualmente a la primera pregunta
    document.getElementById(`preg${preguntaActual}`).classList.add("d-none");
    preguntaActual = 1;
    document.getElementById(`preg${preguntaActual}`).classList.remove("d-none");

    // 3. Resetear barra de progreso y botones de navegación
    document.getElementById("progresoTrivia").style.width = "20%";
    document.getElementById("btnAnterior").classList.add("d-none");
    document.getElementById("btnSiguiente").classList.remove("d-none");
    document.getElementById("btnEvaluar").classList.add("d-none");
}