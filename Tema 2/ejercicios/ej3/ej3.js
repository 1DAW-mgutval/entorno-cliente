'use strict'

// Realiza un programa que cree 100 elementos “checkbox” con números aleatorios.
// Además, la página tendrá un botón “Marcar todos” y un botón “Desmarcar todos”,
// con su correspondiente funcionalidad.

{
    let saltoLinea = document.createElement('br');

    for (let index = 0; index < 100; index++) {
        let input = document.createElement('input');
        input.setAttribute('type', 'checkbox');
        input.setAttribute('id', ('boxN' + index));
        input.setAttribute('name', 'numeros');
        input.setAttribute('value', Math.floor(Math.random() * (201 - 100) + 100));

        let label = document.createElement('label');
        label.setAttribute('for', ('boxN' + index));
        label.textContent = index;

        document.body.append(input, label, saltoLinea);
    }

    
}