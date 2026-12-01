'use strict'
{
    let municipios = {
        Alicante: ['Alicante Capital', 'Elche', 'Orihuela'],
        Castellón: ['Castellón Capital', 'Oropesa', 'Vinaroz'],
        Valencia: ['Valencia Capital', 'Torrent', 'Mislata']
    }

    let provincia = document.querySelector('#provincia');
    provincia.addEventListener('change', () => {
        if (provincia instanceof HTMLSelectElement) {
            let arrayProvincias = Array.from(provincia.options);
            let selectMunicipio = document.querySelector('#municipio');

            if (selectMunicipio.children.length > 0) {
                selectMunicipio.replaceChildren();
            }

            let provinciaSeleccionada = arrayProvincias[provincia.selectedIndex].value;

            if (provinciaSeleccionada != '') {
                municipios[arrayProvincias[provincia.selectedIndex].value].forEach(municipio => {
                    let opcion = document.createElement('option');
                    opcion.value = municipio;
                    opcion.textContent = municipio;
                    selectMunicipio.insertAdjacentElement('beforeend', opcion);
                });
            } else {
                let opcion = document.createElement('option');
                opcion.value = '';
                opcion.textContent = 'Select no seleccionado';
                selectMunicipio.insertAdjacentElement('beforeend', opcion);
            }
        }
    })

    let formulario = document.querySelector('#idform');
    formulario.addEventListener('submit', (e) => {
        let selectProvincia = document.querySelector('#provincia');
        let selectMunicipio = document.querySelector('#municipio');

        let provinciaActual = Array.from(selectProvincia);
        let municipioActual = Array.from(selectMunicipio);
        
        provinciaActual = provinciaActual[selectProvincia.selectedIndex];
        municipioActual = municipioActual[selectMunicipio.selectedIndex];
        
        if (provinciaActual.value === '' || municipioActual.value === '') {
            e.preventDefault();
            alert('debes seleccionar las dos opciones')
        }
    })
}