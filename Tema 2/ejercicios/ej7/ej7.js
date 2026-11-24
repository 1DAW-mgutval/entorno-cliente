'use strict'
{
    let letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E'];
    let parrafo = document.createElement('p');
    parrafo.textContent = 'Ponga una letra';
    document.body.append(parrafo);

    let select = document.createElement('select');
    select.name = 'dnis';
    document.addEventListener('keydown', (evento) => {
        parrafo.textContent = 0;
        if (select.children.length > 0) {
            select.innerHTML = '';
        }
        for (let index = 1; index < 10000; index++) {
            if (letras[index % 23] == evento.key.toUpperCase()) {
                parrafo.textContent++;
                index = index.toString().padStart(4, '0');
                let dni = index + evento.key.toUpperCase();
                let option = document.createElement('option');
                option.setAttribute('value', dni);
                option.textContent = dni;
                select.insertAdjacentElement('beforeend', option);
            }
        }
        if (select.children.length > 0) {
            document.body.append(select);
        } else {
            parrafo.textContent = 'Ponga una letra válida';
            select.remove();
        }
    })
}