'use strict'
{
    function validarEmail(email, listaServidores) {
        if (typeof email == 'string' && listaServidores instanceof Array) {
            let reg = /^[a-z0-9.-_]+@+[a-z0-9]+\.+[a-z]{2,}$/;
            return reg.test(email) 
            && listaServidores.includes(email.split('@')[1]);
        }
        return false;
    }

    let listaServidores=["terra.es","google.com","marca.es","yahoo.es"];
    let formulario = document.querySelector('#idform');
    formulario.addEventListener('submit', (e) => {
        let email = document.querySelector('#idemail');
        if (!validarEmail(email.value, listaServidores)) {
            e.preventDefault();
            console.log('no enviado');
        }
    })
}