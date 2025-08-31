const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Ingresa el código generado: ", codigo => {
  // Obtener últimos 4 caracteres usando slice negativa
  let ultimos4 = codigo.trim().slice(-4);

  console.log("Últimos 4 caracteres del código: " + ultimos4);

  readline.close();
});
