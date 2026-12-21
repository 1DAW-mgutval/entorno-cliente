'use strict'
{
    // CORS:  Cross Origin Resource Sharing = Intercambio de Recursos de Origen Cruzado
    /**
     * Es un mecanismo de seguridad de los navegadores web que controla si una página puede pedir recursos (como datos de una API) a un dominio, protocolo o puerto distinto del suyo.
     * Por defecto, los navegadores aplican la política del mismo origen (Same-Origin Policy) para evitar que un script malicioso lea datos privados de otro sitio.
     * Si el sitio web al que accedes desde el frontend no devuelve la cabecera  Access-Control-Allow-Origin autorizando el acceso desde tu web (desde tu dominio), tu navegadador te da error de cors.
     * 
     * ¿Qué solución hay si quiero hacer un fetch a una url desde el frontend y me da error de CORS? pues usando como intermediario a https://cors-anywhere.herokuapp.com/ , el cual te da acceso temporal.
     * Sintaxis: fetch ('https://cors-anywhere.herokuapp.com/' + url)
     * También hay otras soluciones, como usar Vercel o Cloudfare workers
     * 
     * ¿Y en producción pasa esto también? pues no, porque a la API externa se accede desde el backend, o sea, de backend a backend, y de ese modo no hay problemas de cors.
     * 
     */

    // https://cors-anywhere.herokuapp.com/

    const corsAnywhere = 'https://cors-anywhere.herokuapp.com/'
    const imgURL = "https://iesmartinezm.es/wp-content/uploads/2023/11/20231129_200825-768x102.jpg";
    // const imgURL="https://desguacescorpas.com/wp-content/uploads/oKJFo8ipjIEA1vP6AjBJyAVBJdeWXkdkoRnb3NYeH1VGBjQGKZbDJQ.jpg";

    let boton = document.querySelector('.boton');
    boton.addEventListener('click', () => {
        fetch(corsAnywhere+imgURL)
        .then(respesta => {
            console.log('status: '+respesta.status)
            console.log('status text: '+respesta.statusText)
            console.log('ok: '+respesta.ok)
            if (!respesta.ok) {
                throw new Error("NO OKEY MCKEY");
            }
            return respesta.blob()
        })
        .then(foto => {
            let img = document.createElement('img')
            img.setAttribute('src', URL.createObjectURL(foto))
            document.body.append(img)
        })
        .catch(error => console.error('Error Fetch: '+error.message))
    })
}