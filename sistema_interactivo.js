// sistema_interactivo.js

// TASK 2: Entrada de datos del usuario
// Usamos prompt() para solicitar el nombre del usuario
let nombre = prompt("¿Cuál es tu nombre?"); // Guardamos el nombre en la variable 'nombre'

// Usamos prompt() para solicitar la edad del usuario
let edad = prompt("¿Cuántos años tienes?"); // Guardamos la edad en la variable 'edad'

// TASK 3: Validación de la edad
// Convertimos la edad a número para poder validarla
edad = Number(edad); 

// Verificamos si la edad es un número válido
if (isNaN(edad)) {
  // Si no es un número, mostramos un mensaje de error
  console.error("Error: Por favor, ingresa una edad válida en números.");
} else {
  // TASK 4: Condicionales y mensajes dinámicos
  // Si la edad es menor a 18, mostramos un mensaje personalizado
  if (edad < 18) {
    alert(`Hola ${nombre}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`);
  } 
  // Si la edad es mayor o igual a 18, mostramos un mensaje diferente
  else {
    alert(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`);
  }
}
