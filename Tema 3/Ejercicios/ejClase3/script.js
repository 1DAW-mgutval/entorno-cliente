'use strict'
{
    let saludo = document.createElement('h1');
    document.body.append(saludo);
    let usuario = localStorage.getItem('nombreUsuario');

    let boton = document.createElement('button');
    boton.textContent = 'Borrar sesión';
    boton.addEventListener('click', () =>{
        localStorage.removeItem('nombreUsuario');
        window.history.go(0);
    })
    if (usuario) {
        saludo.textContent = 'Bienvenido, ' + usuario;
        document.body.append(boton);
    } else {
        usuario = prompt('Nombre de usuario:')
        if (usuario && usuario.trim() == usuario) {
            localStorage.setItem('nombreUsuario', usuario)
            saludo.textContent = 'Bienvenido, ' + usuario;
            document.body.append(boton);
        } else {
            saludo.textContent = 'Bienvenido, identifícate';
        }
    }
}