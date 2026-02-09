// Marcador de puntos

// Declaracion de variables
let puntos1 = 0
let puntos2 = 0

const marcador1 = document.getElementById('puntos1')
const marcador2 = document.getElementById('puntos2')

const equipo1 = document.getElementById('equipo1')
const equipo2 = document.getElementById('equipo2')

const historial = document.getElementById('lista-historial')
const msgEquipos = document.getElementById('msg-equipos')

// Actualizar nombre de los equipos
document.getElementById('formulario').addEventListener('submit', (e) => {
    e.preventDefault()

    msgEquipos.textContent = ''
    msgEquipos.className = ''

    const nuevo1 = document.getElementById('input1').value.trim()
    const nuevo2 = document.getElementById('input2').value.trim()

    if (nuevo1 === '' || nuevo2 === '') {
        msgEquipos.textContent = 'Faltan nombres de equipo'
        msgEquipos.className = 'error'
        return
    }

    if (nuevo1.toLowerCase() === nuevo2.toLowerCase()) {
        msgEquipos.textContent = 'Los equipos no pueden llamarse igual'
        msgEquipos.className = 'error'
        return
    }

    equipo1.querySelector('.nombre').textContent = nuevo1
    equipo2.querySelector('.nombre').textContent = nuevo2
    
    msgEquipos.textContent = 'Nombres actualizados'
    msgEquipos.className = 'ok'
})

// Sumar puntos en los marcadores
const botones = document.querySelectorAll('button[data-equipo]')

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const eq = boton.dataset.equipo
        const suma = parseInt(boton.dataset.suma)

        if (eq == '1') {
            puntos1 += suma
            marcador1.textContent = puntos1
        } else {
            puntos2 += suma
            marcador2.textContent = puntos2
        }
        actualizarLider()
        añadirHistorial(eq, suma)
    })
})

// Actualizar el lider en tiempo real
function actualizarLider() {
    equipo1.classList.remove('lider')
    equipo2.classList.remove('lider')

    if (puntos1 > puntos2) {
        equipo1.classList.add('lider')
    } else if (puntos2 > puntos1) {
        equipo2.classList.add('lider')
    }
}

function añadirHistorial(eq, puntos) {
    const li = document.createElement('li')

    const nombre = eq === '1'
        ? equipo1.querySelector('.nombre').textContent
        : equipo2.querySelector('.nombre').textContent

    li.textContent = `${nombre} anotó ${puntos} puntos (${puntos1} - ${puntos2})`

    historial.prepend(li)
}

// Reset del marcador
document.getElementById('reset').addEventListener('click', () => {
    puntos1 = 0
    puntos2 = 0
    marcador1.textContent = 0
    marcador2.textContent = 0

    actualizarLider()

    const li = document.createElement('li')
    li.textContent = 'Marcador reseteado'
    historial.innerHTML = ''
    historial.prepend(li)
})

// Lista de jugadores

// Declaracion de variables
const inputJugador = document.querySelector('#jugador')
const btnAñadir = document.querySelector('#btnAñadir')
const mensajes = document.querySelector('#mensajes')
const listaJugadores = document.querySelector('#listaJugadores')

const jugadores = []

// Función para gestionar los mensajes
function limpiarMensajes() {
    mensajes.innerHTML = ''
    mensajes.className = ''
}

function mostrarMensaje(mensaje, tipo) {
    limpiarMensajes()

    const p = document.createElement('p')
    p.textContent = mensaje

    mensajes.classList.add(tipo)
    mensajes.appendChild(p)
}

function marcarError(elemento) {
    elemento.classList.remove('input-ok')
    elemento.classList.add('input-error')
}

function marcarOk(elemento) {
    elemento.classList.remove('input-error')
    elemento.classList.add('input-ok')
}

function añadirJugadorDOM(nombre) {
    const li = document.createElement('li')

    const span = document.createElement('span')
    span.textContent = nombre

    const btnEliminar = document.createElement('button')
    btnEliminar.type = 'button'
    btnEliminar.textContent = 'Eliminar'

    btnEliminar.addEventListener('click', () => {
        li.remove()

        const nombreNormalizado = nombre.toLowerCase()
        const indice = jugadores.indexOf(nombreNormalizado)

        if (indice !== -1) {
            jugadores.splice(indice, 1)
        }

        mostrarMensaje(`Jugador eliminado: ${nombre}`, 'ok')
    })

    li.appendChild(span)
    li.appendChild(btnEliminar)
    listaJugadores.appendChild(li)
}

// Activamos el botón con el listener
btnAñadir.addEventListener('click', () => {
    const nombre = inputJugador.value.trim()

    if (nombre === '') {
        marcarError(inputJugador)
        mostrarMensaje('Escribe un nombre antes de añadir', 'error')
        return
    }

    const nombreNormalizado = nombre.toLowerCase()

    if (jugadores.includes(nombreNormalizado)) {
        marcarError(inputJugador)
        mostrarMensaje('Este jugador ya está en la lista', 'error')
        return
    }

    jugadores.push(nombreNormalizado)

    marcarOk(inputJugador)
    añadirJugadorDOM(nombre)
    mostrarMensaje('Jugador añadido', 'ok')

    inputJugador.value = ''
    inputJugador.focus()
})