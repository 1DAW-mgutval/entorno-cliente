'use strict'
{
    function calcularRGB() {
        return 'rgb('+Math.floor(Math.random() * 256)+','+Math.floor(Math.random() * 256)+','+Math.floor(Math.random() * 256)+')';
    }

    let botonCrear = document.querySelector('.createButtons');
    botonCrear.addEventListener('click', () =>{
        let nBotones = document.querySelector('#nButtons');
        for (let index = 0; index < nBotones.value; index++) {
            let botonNuevo = document.createElement('button');
            botonNuevo.textContent = calcularRGB();
            botonNuevo.style.backgroundColor = botonNuevo.textContent;
            botonNuevo.classList.add('cambiaColor');
            botonNuevo.addEventListener('click', () =>{
                document.body.style.backgroundColor = botonNuevo.textContent;
            })
            botonCrear.insertAdjacentElement('afterend', botonNuevo);
        }
    })

    let reiniciar = document.querySelector('.reset');
    reiniciar.addEventListener('click', () =>{
        let botonesCambio = document.querySelectorAll('.cambiaColor');
        botonesCambio.forEach(boton => {
            boton.remove();
        });
        document.body.style.backgroundColor = calcularRGB();
    })
}