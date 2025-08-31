const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Ingresa tu correo electrónico: ", correo => {
  // Convierte correo a minúsculas
  let correoMinusculas = correo.trim().toLowerCase();
  // Verifica si termina con '@gmail.com'
  let esGmail = correoMinusculas.endsWith("@gmail.com");

  console.log("Correo normalizado: " + correoMinusculas);
  console.log(esGmail ? "Dominio válido de Gmail" : "Dominio NO válido");

  readline.close();
});
