'use strict'
{
    function validarNombreApellido(texto) {
        if (typeof texto == 'string') {
            let num = /[0-9]/;
            // Creo que poner solo espacios cuenta como no rellenado, por eso hago el trim.
            return texto.trim() !== '' && !(num.test(texto));
        }
        return false;
    }

    function validarFecha(fecha) {
        if (typeof fecha == 'string') {
            let anio = fecha.substring(0, 4);
            if (fecha === '' || parseInt(anio) > 2010) {
                return false;
            }
            return true;
        }
        return false;
    }

    function validarEmail(email) {
        console.log(email)
        if (typeof email == 'string') {
            let reg = /^[a-z0-9.-_]+@+[a-z0-9]+\.+[a-z]{2,}$/;
            return reg.test(email);
        }
        return false;
    }

    function mostrarError(elemento, mensaje) {
        let error = document.createElement('p');
        error.textContent = mensaje;
        error.classList.add('mensajeError');
        elemento.insertAdjacentElement('afterend', error);
        setTimeout(() => {
            error.remove();
        }, 4000);
    }

    function validarMensaje(mensaje) {
        if (typeof mensaje == 'string') {
            let palabras = mensaje.split(' ');
            let caracteres = mensaje.split('');
            // Aquí si cuento los espacios como caracteres porque sino no sabría como hacerlo.
            // Sin embargo, un mensaje con solo espacios si que da error, ya que cuenta como vacío.
            if (mensaje.trim() === '' || palabras.length < 2 || caracteres.length < 10) {
                return false;
            }
            return true;
        }
        return false;
    }

    let nombreApellido = document.querySelector('#idNombreApellidos');
    nombreApellido.addEventListener('blur', (e) => {
        if (!validarNombreApellido(e.target.value)) {
            mostrarError(e.target, 'Nombre y apellidos debe estar rellenado y no contener números');
        }
    })

    let fechaNacimiento = document.querySelector('#idFechaNacimiento');
    fechaNacimiento.addEventListener('blur', (e) => {
        if (!validarFecha(e.target.value)) {
            mostrarError(e.target, 'La fecha debe estar rellenada y con un año anterior a 2010');
        }
    })

    let formulario = document.querySelector('.formulario');
    formulario.addEventListener('submit', e => {
        let enviar = true;
        let campos = new FormData(e.target);
        let campoError = null;
        if (!validarNombreApellido(campos.get('nombreApellidos'))) {
            enviar = false;
            campoError = document.querySelector('#idNombreApellidos');
            mostrarError(campoError, 'Nombre y apellidos debe estar rellenado y no contener números');
        }
        if (!validarEmail(campos.get('correo'))) {
            enviar = false;
            campoError = document.querySelector('#idCorreo');
            mostrarError(campoError, 'Email no válido');
        }
        if (!validarFecha(campos.get('fecha'))) {
            enviar = false;
            campoError = document.querySelector('#idFechaNacimiento');
            mostrarError(campoError, 'La fecha debe estar rellenada y con un año anterior a 2010');
        }
        // Al ser validaciones sencillas no veo la necesidad de hacer una función.
        if (campos.get('nsexo') === null) {
            enviar = false;
            campoError = document.querySelector('.divRadio');
            mostrarError(campoError, 'Debes seleccionar un sexo');
        }
        if (campos.getAll('aficiones').length < 2) {
            enviar = false;
            campoError = document.querySelector('.divAficiones');
            mostrarError(campoError, 'Debes seleccionar al menos 2 aficiones');
        }
        if (campos.get('ciudad') === 'Almería') {
            enviar = false;
            campoError = document.querySelector('.divCiudades');
            mostrarError(campoError, 'No puedes seleccionar Almería como ciudad');
        }
        // Esta validación es otra vez una más compleja así que aquí si que hago una función
        if (!validarMensaje(campos.get('mensaje'))) {
            enviar = false;
            campoError = document.querySelector('.divMensaje');
            mostrarError(campoError, 'El mensaje debe tener 2 palabras y mínimo 10 caracteres');
        }

        if (!enviar) {
            e.preventDefault();
        }
    })
}