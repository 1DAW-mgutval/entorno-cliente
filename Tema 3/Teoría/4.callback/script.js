'use strict'
{
    let myCallback = () => alert('Hola mundo con retraso');
    // setTimeout(myCallback, 3000);



    let miArray = ['Perro', 'Gato', 'Elefante'];
    let f = function () {
        for (const animal of miArray) {
            console.log(animal)
        }
        for (let index = 0; index < 5000; index++) {
            console.log('Joseda Mariquitita de playa')
        }
    }
    function modificarArray(array, callback) {
        array.push('Jirafa');
        callback();
        array.push('Rinoceronte');
    }
    modificarArray(miArray, f);


    function saludar(nombre, callback) {
        console.log('hola, '+nombre)
        callback('Pepe')
    }
    function despedirse(n) {
        console.log('Adiós, '+n)
    }
    saludar('Carlos', despedirse);
}