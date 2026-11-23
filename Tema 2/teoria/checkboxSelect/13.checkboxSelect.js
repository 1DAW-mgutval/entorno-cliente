'use strict'
{
    let inputCheckbox = document.getElementsByName("nComidas");
    console.log("Hay", inputCheckbox.length, "opciones de nComidas.");

    for (const elemento of inputCheckbox) {
        if (elemento instanceof HTMLInputElement) {
            elemento.addEventListener("change", (e) => {
                if (elemento.checked) {
                    console.log(`Checkbox ${elemento.nextElementSibling.textContent} checked: elemento.value=${elemento.value}`)
                    // console.log(`Checkbox ${elemento.nextElementSibling.textContent}: this.value=${this.value}`)
                    // console.log(`Checkbox ${elemento.nextElementSibling.textContent}: e.target.value=${e.target.value}`)
                }
            })
        }
    }

    let select = document.getElementById("idSelect1");
    console.log(`El select ${select.previousElementSibling.textContent}`)

    if (select instanceof HTMLSelectElement) {
        for (const element of select) {
            if (element instanceof HTMLOptionElement) {
                console.log(element);
                if (element.selected) {
                    console.log(element.value, select.selectedIndex)
                }
            }
        }

        let arraySelect = Array.from(select.options);
        arraySelect.forEach(e => {
            console.log(`El lenguaje elegido es ${e.value} y tiene el valor ${e.textContent}`)
        })

        console.log(arraySelect[select.selectedIndex].value);

        select.addEventListener("change", (e) => {
            console.log(`Select ${arraySelect[select.selectedIndex].textContent} selected: select.selectedIndex=${select.selectedIndex}`)
            console.log(`Select ${arraySelect[select.selectedIndex].textContent} selected: arraySelect[select.selectedIndex].value=${arraySelect[select.selectedIndex].value}`)
            console.log(`Select ${arraySelect[select.selectedIndex].textContent} selected: arraySelect[select.selectedIndex].textContent=${arraySelect[select.selectedIndex].textContent}`)
        })
    }
}