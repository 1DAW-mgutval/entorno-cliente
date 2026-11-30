enlace.style.setProperty('text-decoration', 'none');
enlace.style.textDecoration = 'underline';

for (const element of document.body.children) {
    console.log(element);
}
let primerAvion = ulAviones.firstElementChild;
let ultimoAvion = ulAviones.lastElementChild;
let ulCoches = ulAviones.previousElementSibling;
let enlace = ulAviones.nextElementSibling;

botonAbrirVentana.addEventListener('click', () => {
    ventana = window.open('https://feet.net');
})
botonCerrarVentana.addEventListener('click', () => {
    ventana.close();
})

for (const element of select) {
    if (element instanceof HTMLOptionElement) {
        console.log(element);
        if (element.selected) {
            console.log(element.value, select.selectedIndex)
        }
    }
}