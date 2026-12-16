'use strict'
{
    localStorage.setItem('nombre', 'Jacinta');
    localStorage.setItem('nombre', 'Fortunata');
    console.log(localStorage.getItem('nombre'));
    console.log(localStorage.getItem('nombreInexistente'));
    localStorage.removeItem('nombre')
    console.log(localStorage.getItem('nombre'));
    localStorage.removeItem('nombreInexistente')
    localStorage.setItem('nombre', 'Jacinta');
    localStorage.clear()

    sessionStorage.setItem('color', 'beige');
    sessionStorage.setItem('tamano', 'medio');

    let miArray = [
        'nombre1',
        'nombre2',
        'nombre3'
    ];

    localStorage.setItem('nombres', JSON.stringify(miArray));
    let datosRecuperados = JSON.parse(localStorage.getItem('nombres'));
    console.log(datosRecuperados[0]);

    localStorage.setItem('number', 10+1);
    console.log(localStorage.getItem('number')+1);
}