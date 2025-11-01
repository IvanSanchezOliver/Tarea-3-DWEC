const botonFecha = document.getElementById("botonFecha")

//Creo una variable para almacenar la fecha de hoy
const hoy = new Date()

//A partir de la variable "hoy" consigo por separado el dia/mes/año
const dia = hoy.getDate()
const mes = hoy.getMonth() + 1
const año = hoy.getFullYear()

//Para sacar el resto del año me guardo la fecha de fin de año
const finDeAño = new Date(año, 11, 31)

//Resto la fecha de fin de año menos la actual y converto a dias
const diferencia = finDeAño - hoy
const diasRestantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24))

botonFecha.addEventListener("click", function mostrarFecha() {
    let nuevaVentana = window.open("", "ventana", "width=600 height=400")
    nuevaVentana.document.write ("Hoy es " + dia + "/" + mes + "/" + año + " y quedan " + diasRestantes + " dias para fin de año.")
})