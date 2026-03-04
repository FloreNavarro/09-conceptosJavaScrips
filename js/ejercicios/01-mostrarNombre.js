//como pedir un dato al usuario y  mostrarlo por pantalla

// const nombre = alert("Ingresa tu nombre") //mensaje con lo que escribi entre parentesis con el boton aceptar

const nombre = prompt ("Ingresa tu nombre")// aparece la ventana con lo que escribi entre parentesis mas un imput
const apellido = prompt ("Ingresa tu apellido")

console.log(nombre)
console.log(apellido)

//mostrar un mensaje por consola

alert("tu nombre y apellido es: " + nombre + ", " + apellido)

document.writeln("<p>Tu nombre y apellido es: " + nombre + ", " + apellido + "</p>") //escribe en el documento, como que tire texto dentro del html pero no lo coloca dentro de ninguna etiqueta
document.writeln("<p>Tu nombre y apellido es: {$nombre}, {$apellido}, </p>")

//cerramos el documento
 //document.close()