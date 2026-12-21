'use strict'
{
    let misDatos = '';
    let miParrafo = document.querySelector('.parrafo')
    // fetch('../recursos/texto.txt')
    // .then(respuesta => {
    //         let miTexto = respuesta.text();
    //         return miTexto;
    //     }
    // )
    // .then((datos) =>{
    //     // console.log(datos)
    //     misDatos = datos;
    //     miParrafo.textContent = datos;
    // })

    // setTimeout(() => {
    //     console.log(misDatos);
    // }, 1000);

    // Versión corta
    // fetch('../recursos/texto.txt')
    // .then(respuesta => respuesta.text())
    // .then(console.log)

    // fetch a una foto
    let imagen = document.querySelector('.imagen');
    // fetch('../recursos/images.jpg')
    // .then(respuesta => respuesta.blob())
    // .then(respuesta => imagen.setAttribute('src', URL.createObjectURL(respuesta)))
    // .catch(() => console.error('No amo a joseda'))

    fetch('https://pokeapi.co/api/v2/pokemon/6')
    .then(respuesta => respuesta.json())
    .then(pokemon => {
        imagen.setAttribute('src', pokemon.sprites.versions['generation-viii']['sword-shield'].front_shiny)
        console.log(pokemon.sprites.versions['generation-viii']['sword-shield'])
    })
}