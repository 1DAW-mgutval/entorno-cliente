'use strict'
{
    let saludo = document.createElement('h1');
    document.body.append(saludo);
    let usuario = await cookieStore.get('nombreUsuario');

    let boton = document.createElement('button');
    boton.textContent = 'Borrar sesión';
    boton.addEventListener('click', () =>{
        cookieStore.delete('nombreUsuario');
        window.history.go(0);
    })
    if (usuario) {
        saludo.textContent = 'Bienvenido, ' + usuario.value;
        document.body.append(boton);
    } else {
        usuario = prompt('Nombre de usuario:')
        if (usuario && usuario.trim() == usuario) {
            cookieStore.set({
                name: 'nombreUsuario',
                value: usuario
            });
            saludo.textContent = 'Bienvenido, ' + usuario;
            document.body.append(boton);
        } else {
            saludo.textContent = 'Bienvenido, identifícate';
        }
    }
}