const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Ingresa tu nombre completo: ", nombre => {
  let nombreLimpio = nombre.trim();
  let caracteresSinEspacios = nombreLimpio.replace(/\s/g, '').length;
  
  console.log("Nombre limpio: '" + nombreLimpio + "'");
  console.log("Cantidad de caracteres sin espacios: " + caracteresSinEspacios);

  readline.close();
});

