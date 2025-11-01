const boton = document.getElementById("botonContador")
const numeroContador = document.getElementById("contador")

//Me creo una variable contador dandole el valor desde local storage y si no no hay valor en local storage le doy 0 
let contador = localStorage.getItem("contador") || 0

numeroContador.innerHTML = contador;

boton.addEventListener("click", function aumentarContador(){
    //Compruebo que el numero este dentro del limite de los integer seguros
    if (contador >= Number.MAX_SAFE_INTEGER) {
        alert("Ya no se pueden realizar más clicks")
        return
    }
    contador++
    numeroContador.innerHTML = contador

    //Me creo la variable contador en local storage y le almaceno el valor de contador
    localStorage.setItem("contador", contador)
})