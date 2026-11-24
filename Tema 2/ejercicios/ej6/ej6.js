'use strict'
{
    let saludos = null;
    let botonSaludo = document.createElement('button');
    botonSaludo.textContent = 'Comenzar Saludos';
    document.body.append(botonSaludo);
    botonSaludo.addEventListener('click', () => {
        saludos = setInterval(() => {
            alert('hola');
        }, 5000);
    });

    let botonParar = document.createElement('button');
    botonParar.textContent = 'Parar Saludos';
    document.body.append(botonParar);
    botonParar.addEventListener('click', () => {
        if (saludos != null) {
            clearInterval(saludos);
            saludos = null;
        } else {
            alert('NO SE ESTÁ SALUDANDO')
        }
    });
}