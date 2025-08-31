const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Ingresa un mensaje: ", mensaje => {
  // Convertir mensaje y palabra a minúscula para búsqueda insensible a mayúsculas
  let mensajeMinusculas = mensaje.toLowerCase();
  let posicion = mensajeMinusculas.indexOf("error");

  if (posicion !== -1) {
    console.log("La palabra 'error' aparece en la posición: " + posicion);
  } else {
    console.log("La palabra 'error' no se encontró en el mensaje.");
  }

  readline.close();
});
