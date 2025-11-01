const input = document.getElementById("texto")
const comprimir = document.getElementById("comprimirCadena")
const descomprimir = document.getElementById("descomprimirCadena")

// Aquí obtengo el texto del input para comprimirlo cuando hago clic en el botón
comprimir.addEventListener("click", function comprimirCadena(){

    let texto = input.value
    texto = texto.replace(/ /g, "?")

    // Compruebo que el texto no contenga números
    if (/[0-9]/.test(texto)) {
        alert("No es posible introducir números")
        return
    }

    let contador = 1
    let resultado = ""

    // Recorro el texto para contar cuántas veces seguidas se repite cada carácter
    for (let i = 0; i < texto.length; i++) {
        let caracterActual = texto.charAt(i)
        
        if (caracterActual == texto.charAt(i+1)) {
            contador++
        }
        else{
            // Si un carácter se repite, lo sustituyo por el número de repeticiones seguido del carácter
            if (contador > 1) {
                resultado += contador + caracterActual
            }
            else {
                resultado += caracterActual
            }
            contador = 1
        }
        
    }
    console.log(resultado)
    document.getElementById("resultado").innerHTML = resultado
    
})

// Aquí descomprimo el texto cuando hago clic en el boton
descomprimir.addEventListener("click", function descomprimirCadena() {
    let texto = input.value
    let resultado = ""
    let numero = ""

    // Recorro el texto comprimido para reconstruir la cadena original
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto.charAt(i)

        // Si encuentro un número, lo guardo para saber cuántas veces repetir el siguiente carácter
        if (/[0-9]/.test(caracter)) {
            numero += caracter
        } else {
            let repeticiones

            if (numero) {
                repeticiones = parseInt(numero)
            } else {
                repeticiones = 1
            }

            if (caracter == "?") {
                resultado += " ".repeat(repeticiones)
            } else {
                resultado += caracter.repeat(repeticiones)
            }
            numero = ""
        }
    }

    document.getElementById("resultado").innerHTML = resultado
})

