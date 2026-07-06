const intro = document.getElementById("intro");
const reliquia = document.getElementById("reliquia");
const misionFinal = document.getElementById("misionFinal");
const pantallaFinal = document.getElementById("pantallaFinal");
const epilogo = document.getElementById("epilogo");

const barraProgreso = document.getElementById("barraProgreso");
const textoProgreso = document.getElementById("textoProgreso");

const nombreReliquia = document.getElementById("nombreReliquia");
const textoAcertijo = document.getElementById("textoAcertijo");
const respuesta = document.getElementById("respuesta");
const mensaje = document.getElementById("mensaje");
const botonVerificar = document.getElementById("verificar");

const reliquias = [

{
    nombre:"Reliquia de la Niñez",
    acertijo:"Pequeños viajeros de tela y color, descansan en un cajón sin calor, donde los pasos del ayer se van a esconder",
    respuesta:["cajon","cajón"]
},

{
    nombre:"Reliquia de la Sabiduría",
    acertijo:"Verde guardiana de calma y razón, crece en silencio, sin prisa ni acción",
    respuesta:["planta"]
},

{
    nombre:"Reliquia de la Aventura",
    acertijo:"Donde el mundo se mira sin ser recorrido, y lo lejano parece estar escondido…",
    respuesta:["detras de la tele","detrás de la tele"]
},

{
    nombre:"Reliquia de la Valentía",
    acertijo:"Entre calor y luz escondida, nace la fuerza nunca vencida",
    respuesta:["estufa"]
},

{
    nombre:"Reliquia de la Amistad",
    acertijo:"Entre agua que va y viene sin parar, la amistad no deja de girar",
    respuesta:["lavadora"]
},

{
    nombre:"Reliquia del Destino",
    acertijo:"Rojo latente que el tiempo marcó, guarda en él caminos que nadie olvidó.",
    respuesta:["caja roja"]
},

{
    nombre:"Reliquia del Coraje",
    acertijo:"Gritos de estadio, historia y razón, guardan fuego en el corazón.",
    respuesta:["album","álbum"]
},

{
    nombre:"Reliquia de la Lujuria",
    acertijo:"Entre telas suaves que el tiempo abrazó, la belleza llegó y se coló…",
    respuesta:["entre la ropa"]
},

{
    nombre:"Reliquia del Espíritu",
    acertijo:"Pequeño guardián orejón de historias y fe, colgado en silencio sin saber porqué…",
    respuesta:["bota de mickey"]
},

{
    nombre:"Reliquia de la Armonía",
    acertijo:"Negra compañera de lo que se lleva, en su silencio las cosas en ella quedan…",
    respuesta:["cartera negra"]
},

{
    nombre:"Reliquia de la Magia",
    acertijo:"Donde la luz se pierde bajo la mirada de un mundo, la magia despierta debajo, en lo profundo",
    respuesta:["bajo la tele"]
},

{
    nombre:"Reliquia del Camino",
    acertijo:"Pegado al cuerpo que siempre va, durante el trayecto tus secretos guardará",
    respuesta:["bolsillo"]
},

{
    nombre:"Reliquia de los Sueños",
    acertijo:"Entre madera y pausa del día, los sueños encuentran melodía",
    respuesta:["silla"]
},

{
    nombre:"Reliquia de la Belleza",
    acertijo:"Entre pinceles, tonos y verdad, la belleza guarda su identidad",
    respuesta:["cosmetiquero"]
},

{
    nombre:"Reliquia del Fuego",
    acertijo:"Entre sueños de un guardián con 10 niveles de sabiduría, el calor hogareño protege con su armaduría",
    respuesta:["cama del toby"]
},

{
    nombre:"Reliquia del Amor",
    acertijo:"En el lugar donde el tiempo no entra, el amor se conserva y se encuentra",
    respuesta:["refrigerador","refri"]
},

{
    nombre:"Reliquia de la Mariposa",
    acertijo:"Pequeño molde de pasos, que guarda experiencias y muchos lazos…",
    respuesta:["caja de zapatos"]
},

{
    nombre:"Reliquia del Sonido",
    acertijo:"En un pequeño volador de tela que parece flotar, se encuentran los ecos del mundo que comienzan a cantar.",
    respuesta:["appa"]
},

{
    nombre:"Reliquia de la Piedra",
    acertijo:"Oscura repisa de calma y poder, la piedra decide permanecer",
    respuesta:["repisa negra"]
},

{
    nombre:"Reliquia del Vuelo",
    acertijo:"En un recipiente sin peso ni gran valor, su color rosa resalta a su alrededor",
    respuesta:["vaso rosa"]
},

{
    nombre:"Reliquia del Agua",
    acertijo:"Bajo un portal de letras y de artificial creación, el agua esconde su bendición",
    respuesta:["debajo del compu","bajo el computador"]
},

{
    nombre:"Reliquia de la Grandeza",
    acertijo:"Junto al lugar donde terminan los días, la grandeza te espera para compartir alegrías",
    respuesta:["velador"]
},

{
    nombre:"Reliquia de la Recuperación",
    acertijo:"Donde el viento acaricia el cristal, te susurra una comida que te va a gustar",
    respuesta:["marco de la ventana"]
},

{
    nombre:"Reliquia del Héroe",
    acertijo:"La última reliquia no espera en un hogar, sino en aquello que te hace viajar. Tras de ti, donde termina el camino recorrido, el tesoro del héroe ha permanecido",
    respuesta:["maletero del auto"]
}

];

let reliquiaActual = 0;

function actualizarProgreso() {

    const porcentaje = (reliquiaActual / reliquias.length) * 100;

    barraProgreso.style.width = porcentaje + "%";

    textoProgreso.textContent =
        `Reliquia ${reliquiaActual + 1} de ${reliquias.length}`;

}

function cargarReliquia() {

    nombreReliquia.textContent = reliquias[reliquiaActual].nombre;
    textoAcertijo.textContent = reliquias[reliquiaActual].acertijo;

    respuesta.value = "";
    mensaje.textContent = "";

    actualizarProgreso();

}

document.getElementById("comenzar").onclick = () => {

    intro.classList.add("oculto");
    reliquia.classList.remove("oculto");

    cargarReliquia();

};

document.getElementById("continuarFinal").onclick = () => {

    misionFinal.classList.add("oculto");
    reliquia.classList.remove("oculto");

    cargarReliquia();

};

botonVerificar.onclick = () => {

    const intento = respuesta.value.trim().toLowerCase();

    if (reliquias[reliquiaActual].respuesta.includes(intento)) {

        mensaje.textContent = "✨ ¡Correcto! Has obtenido la reliquia.";

        reliquiaActual++;

        if (reliquiaActual === 23) {

            reliquia.classList.add("oculto");
            misionFinal.classList.remove("oculto");

            return;

        }

        if (reliquiaActual >= reliquias.length) {

            barraProgreso.style.width = "100%";

            textoProgreso.textContent =
                `Reliquia{reliquias.length} {reliquias.length}`;

            reliquia.classList.add("oculto");
            pantallaFinal.classList.remove("oculto");

            setTimeout(() => {

                epilogo.style.display = "block";

            }, 2000);

            return;

        }

        cargarReliquia();

    } else {

        mensaje.textContent = "❌ Esa no parece ser la respuesta.";

    }

};
