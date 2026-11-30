'use strict'
{
    function validarDNI(dni) {
        let regExp = /^[0-9]{8}[A-Za-z]{1}$/;
        if (regExp.test(dni) && typeof dni == 'string') {
            let caracteres = ['T','R','W','A','G','M','Y','F','P','D','X','B','N','J','Z','S','Q','V','H','L','C','K','E'];
            let resto = parseInt(dni.substring(0,8))%23;
            if (caracteres[resto] == dni.charAt(8).toUpperCase()) {
                return true;
            }
        }
        return false;
    }

    let dni = document.querySelector('#iddni');
    dni.addEventListener('blur', (e) =>{
        if (!validarDNI(e.target.value)) {
            let error = document.createElement('p');
            error.textContent = 'El DNI no es válido.';
            error.classList.add('error');
            dni.insertAdjacentElement('beforebegin', error);
            setInterval(() => {
                error.remove();
            }, 5000);
        }
    })

    let formulario = document.querySelector('#idform');
    formulario.addEventListener('submit', (e) =>{
        e.preventDefault();
        if (validarDNI(dni.value)) {
            formulario.submit();
        }
    })
}