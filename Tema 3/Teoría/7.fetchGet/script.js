'use strict'
{
    function insertarSalto() {
        let salto = document.createElement('br')
        document.body.append(salto)
    }

    let img = document.querySelector('.imagen')

    let amor = '../recursos/images.jpg'

    let btn1 = document.createElement('button')
    btn1.textContent = 'Cargar recurso local'
    document.body.insertAdjacentElement('afterbegin', btn1)
    btn1.addEventListener('click', () => {
        fetch(amor)
            .then(respuesta => {
                console.log('status: ' + respuesta.status)
                console.log('status text: ' + respuesta.statusText)
                console.log('ok: ' + respuesta.ok)
                console.log('type: ' + respuesta.type)
                console.log('url: ' + respuesta.url)

                if (!respuesta.ok) {
                    throw new Error("");
                }
                return respuesta.blob()
            })
            .then(respuesta => img.src = URL.createObjectURL(respuesta))
            .catch(error => console.error('No se ha encontrado'))
    })

    let numPokedex = document.createElement('input')
    numPokedex.type = 'text';
    let btn2 = document.createElement('button')
    btn2.textContent = 'Acceso a mi API'
    btn1.insertAdjacentElement('afterend', numPokedex)
    numPokedex.insertAdjacentElement('afterend', btn2)
    let h1 = document.createElement('h1')
    btn2.addEventListener('click', () => {
        let api = 'https://pokeapi.co/api/v2/pokemon/' + numPokedex.value;
        // fetch(api)
        fetch(api, {
            method: 'GET',
            // mode: 'same-origin'
            // mode: 'no-cors'
        })
            .then(respuesta => {
                console.log('status: ' + respuesta.status)
                console.log('status text: ' + respuesta.statusText)
                console.log('ok: ' + respuesta.ok)
                console.log('type: ' + respuesta.type)
                console.log('url: ' + respuesta.url)

                if (!respuesta.ok) {
                    throw new Error("");
                }
                return respuesta.json()
            })
            .then(respuesta => {
                h1.textContent = respuesta.name.toUpperCase()
                img.insertAdjacentElement('beforebegin', h1)
                img.src = respuesta.sprites.front_shiny
            })
            .catch(() => console.error('No se ha encontrado'))
    })
}