'use strict'
{
    let formulario = document.querySelector('#idFormulario');
    let datos = new FormData(formulario);
    console.log(datos.get('nombre'));
    console.log(datos.get('edad'));
    console.log(datos.get('email'));

    for (const campo of datos.values()) {
        console.log(campo);
    }

    for (const campo of datos.entries()) {
        console.log(campo);
    }
    formulario.addEventListener('submit', (e) => {
        
    })
}