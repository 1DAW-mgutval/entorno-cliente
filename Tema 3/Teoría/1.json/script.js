'use strict'
{
    console.log('---------------JSON CON STRING-----------------')
    let str = 'HOLA CARACOLA'
    let strJson = JSON.stringify(str)
    console.log(str)
    console.log(strJson)
    let informacionOriginal = JSON.parse(strJson)
    console.log(informacionOriginal)

    console.log('---------------JSON CON ARRAY-----------------')
    let miArray = new Array()
    miArray[0] = 'Hola Mundo'
    miArray[1] = 'Hola Galaxia'
    let miArrayJson = JSON.stringify(miArray)
    console.log(miArray)
    console.log(miArrayJson)
    console.log(miArrayJson[0])
    informacionOriginal = JSON.parse(miArrayJson)
    console.log(informacionOriginal)

    console.log('---------------JSON CON OBJETO LITERAL--------------')
    let miOL = {
        nombre: 'Juan',
        edad: 20,
        dni: '29123456J'
    }
    let miOLJson = JSON.stringify(miOL)
    console.log(miOL)
    console.log(miOLJson)
    informacionOriginal = JSON.parse(miOLJson)
    console.log(informacionOriginal)

    console.log('---------------JSON CON ARRAY DE OBJETOS LITERALES------------')
    let miArrayOL = new Array();
    miArrayOL.push(miOL);
    let miOL2 = {
        nombre: 'Jacobo',
        edad: 28,
        dni: '30123456J'
    }
    miArrayOL.push(miOL2)
    let miArrayOLJson = JSON.stringify(miArrayOL)
    console.log(miArrayOL)
    console.log(miArrayOLJson)
    informacionOriginal = JSON.parse(miArrayOLJson)
    console.log(informacionOriginal)
}