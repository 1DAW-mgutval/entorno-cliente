'use strict'
{
    function isAnagrama(texto1, texto2) {
        let contadorCaracter = [];
        let res = true;
        texto1.forEach(palabra1 => {
            palabra1.split('').forEach((caracter1) => {
                if (!contadorCaracter[caracter1]) {
                    contadorCaracter[caracter1] = 1;
                } else{
                    contadorCaracter[caracter1]++;
                }
            })
        });
        texto2.forEach(palabra2 => {
            palabra2.split('').forEach((caracter2) => {
                if (!contadorCaracter[caracter2]) {
                    res = false;
                } else {
                    contadorCaracter[caracter2]--;
                }
            })
        });
        for (const caracter in contadorCaracter) {
            if (contadorCaracter[caracter] != 0) {
                res = false;
            }
        }
        return res;
    }

    let form = document.querySelector('#idform');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let texto1 = document.querySelector('#texto1').value.toLowerCase().split(' ');
        let texto2 = document.querySelector('#texto2').value.toLowerCase().split(' ');
        if (!isAnagrama(texto1, texto2)) {
            e.preventDefault();
            alert('no son anagramas');
        }
    })
}