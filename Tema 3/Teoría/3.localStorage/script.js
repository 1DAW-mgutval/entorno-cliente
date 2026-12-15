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
}