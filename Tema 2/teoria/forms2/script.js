'use strict'
// Compruebas si está todo bien. Si está todo OK, se envía (formulario.submit).
// Sino, mensajes de error
// Si hay algo que está mal, se hace el preventDefault
{
    function validarContrasena(passwd) {
        if (typeof passwd == 'string') {
            const longitudValida = /^.{4,8}$/.test(passwd);
            const tieneMinuscula = /[a-zñ]/.test(passwd);
            const tieneMayuscula = /[A-ZÑ]/.test(passwd);
            const tieneNumero = /[0-9]/.test(passwd);
            const tieneCaracterEspecial = /[^a-zA-Z0-9ñÑ\s]/.test(passwd);
            return longitudValida && tieneMayuscula && tieneMinuscula && tieneNumero && tieneCaracterEspecial;
        }
        return false;
    }

    function validarTexto(texto) {
        if (typeof texto == 'string') {
            return texto.length >= 5 && texto.length <= 10;
        }
        return false;
    }

    function validarEmail(email) {
        if (typeof email == 'string') {
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); 
        }
        return false;
    }

    let mostrarMensajeDeError = (mensaje, elemento) => {
        if (elemento instanceof HTMLElement) {     
            const alerta = document.createElement('p');
            alerta.textContent = mensaje;
            alerta.classList.add('error');
            elemento.insertAdjacentElement('afterend', alerta);
            setTimeout(() => {
                alerta.remove();
            }, 3000);
        }
    }

    let formulario = document.querySelector('#idForm');
    formulario.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValidPassword = true;
        let isValidTexto = true;
        let isValidEmail = true;

        const password = formulario.idPassword;
        console.log(password.value);
        if (!validarContrasena(password.value)) {
            mostrarMensajeDeError('Contraseña no válida', password);
            isValidPassword = false;
        }

        const texto = formulario.idTexto;
        if (!validarTexto(texto.value)) {
            mostrarMensajeDeError('La longitud debe estar entre 5 y 10', texto);
            isValidTexto = false;
        }

        const email = formulario.idEmail;
        if (!validarEmail(email.value)) {
            mostrarMensajeDeError('Debes poner un email válido', email);
            isValidEmail = false;
        }

        if (isValidPassword && isValidTexto && isValidEmail) {
            // formulario.submit();
            alert('se envía');
        }
    })
}