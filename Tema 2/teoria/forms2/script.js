'use strict'
{
    let formulario = document.querySelector('#idForm');
    formulario.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('funciona');
    })
}