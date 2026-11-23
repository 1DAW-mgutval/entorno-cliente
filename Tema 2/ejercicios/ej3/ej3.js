'use strict'

// Realiza un programa que cree 100 elementos “checkbox” con números aleatorios.
// Además, la página tendrá un botón “Marcar todos” y un botón “Desmarcar todos”,
// con su correspondiente funcionalidad.

{
    let botonMarcar = document.createElement('button');
    botonMarcar.textContent = 'Marcar todos';
    document.body.append(botonMarcar);
    botonMarcar.addEventListener('click', () => {
        let boxes = document.getElementsByName('numeros');
        for (const element of boxes) {
            if (!element.checked) {
                element.checked = true;
            }
        }
    })

    let botonDesmarcar = document.createElement('button');
    botonDesmarcar.textContent = 'Desmarcar todos';
    document.body.append(botonDesmarcar);
    botonDesmarcar.addEventListener('click', () => {
        let boxes = document.getElementsByName('numeros');
        for (const element of boxes) {
            if (element.checked) {
                element.checked = false;
            }
        }
    })

    for (let index = 0; index < 100; index++) {
        let input = document.createElement('input');
        input.setAttribute('type', 'checkbox');
        input.setAttribute('id', ('boxN' + index));
        input.setAttribute('name', 'numeros');
        input.setAttribute('value', Math.floor(Math.random() * (201 - 100) + 100));

        let label = document.createElement('label');
        label.setAttribute('for', ('boxN' + index));
        label.textContent = index;

        document.body.append(input, label);

        input.addEventListener('change', () => {
            if (input.checked) {
                console.log('Check'+input.id+' marcado.');
            } else {
                console.log('Check'+input.id+' desmarcado. Siendo '+input.value+' el value');
            }
        })
    }

    
}