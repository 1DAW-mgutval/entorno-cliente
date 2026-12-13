'use strict'
{
    function colorAleatorio() {
        return 'rgb(' + Math.floor(Math.random() * 256) + ',' + Math.floor(Math.random() * 256) + ',' + Math.floor(Math.random() * 256) + ')';
    }

    let select = document.createElement('select');
    let option = document.createElement('option');
    option.textContent = 'Seleccione un color';
    option.value = 'white';
    select.insertAdjacentElement('afterbegin', option);
    for (let index = 0; index < 10; index++) {
        let color = colorAleatorio();
        option = document.createElement('option');
        option.textContent = color;
        option.value = color;
        option.style.backgroundColor = color;
        select.insertAdjacentElement('beforeend', option);
    }
    select.addEventListener('change', () => {
        document.body.style.backgroundColor = select.value;
    })

    let checkcolor = document.querySelector('#colores');
    checkcolor.addEventListener('change', () => {
        if (checkcolor.checked) {
            checkcolor.insertAdjacentElement('afterend', select);
        } else {
            select.remove();
        }
    })

    function validarUsuario(usuario) {
        if (typeof usuario == 'string') {
            return usuario != null && usuario.length > 2 && usuario.length < 10;
        }
    }
    // Validacion de datos
    let formulario = document.querySelector('.formulario');
    formulario.addEventListener('submit', (e) => {
        let datos = new FormData(formulario);
        let enviar = true;
        if (!validarUsuario(datos.get('usuario'))) {
            enviar = false;
            console.log('usuario mal')
        }
        if (datos.getAll('color_preferido').length < 2) {
            enviar = false;
            console.log('colores mal')
        }

        if (!enviar) {
            e.preventDefault()
        }
    })
}