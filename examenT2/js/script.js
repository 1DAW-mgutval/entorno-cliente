'use strict'
{
    function colorAleatorio() {
        return 'rgb(' + Math.floor(Math.random() * 256) + ',' + Math.floor(Math.random() * 256) + ',' + Math.floor(Math.random() * 256) + ')';
    }
    function validarUsuario(usuario) {
        if (typeof usuario == 'string') {
            let number = /^\D+$/;
            let space = /^\S+$/;
            return space.test(usuario) && number.test(usuario) && usuario.length < 6;
        }
        return false;
    }
    function validarMensaje(mensaje) {
        if (typeof mensaje == 'string') {
            return mensaje == mensaje.trim() && !mensaje.includes('¡') && !mensaje.includes('¿') && mensaje.length > 5;
        }
        return false;
    }
    function mostrarError(elemento, mensaje) {
        let error = document.createElement('p');
        error.textContent = mensaje;
        error.classList.add('error');
        elemento.insertAdjacentElement('afterend', error);
        setInterval(() => {
            error.remove()
        }, 3000)
    }

    let divColores = document.querySelector('.colores');
    let checkColores = document.querySelector('#colores');

    let select = document.createElement('select');
    select.addEventListener('change', (e) => {
        if (e.target.value != 'default') {
            document.body.style.backgroundColor = e.target.value;
        }
    })
    checkColores.addEventListener('change', () => {
        if (checkColores.checked) {
            let option = document.createElement('option');
            option.value = 'default';
            option.textContent = 'Selecciona color';
            select.insertAdjacentElement('afterbegin', option);
            if (select.children.length > 1) {
                select.replaceChildren(option)
            }
            for (let index = 0; index < 10; index++) {
                let color = colorAleatorio();
                option = document.createElement('option');
                option.value = color;
                option.textContent = color;
                option.style.setProperty('background-color', color);
                select.insertAdjacentElement('beforeend', option);
            }
            divColores.insertAdjacentElement('afterend', select);
        } else {
            select.remove();
            document.body.style.backgroundColor = colorAleatorio();
        }
    })

    let formulario = document.querySelector('.formulario');
    formulario.addEventListener('submit', (e) => {
        let datos = new FormData(formulario);
        let enviar = true;
        if (!validarUsuario(datos.get('usuario'))) {
            enviar = false;
            mostrarError(document.querySelector('.divUsuario'), 'El campo usuario es inválido');
        }
        if (!validarMensaje(datos.get('mensaje'))) {
            enviar = false;
            mostrarError(document.querySelector('.divMensaje'), 'El campo mensaje es inválido');
        }
        if (datos.getAll('color_preferido').length < 2) {
            enviar = false;
            mostrarError(document.querySelector('.divColores'), 'No has seleccionado al menos 2 colores');
        }

        if (!enviar) {
            e.preventDefault();
        }
    })
}