function ejecutarOpcion() {

  let opcion = document.getElementById("opciones").value;
  let mensaje = document.getElementById("mensaje");

  mensaje.className = "";

  switch (opcion) {
    case "100":
      mensaje.textContent = "El numero 100 esta en el primer rango (100-300). ";
      mensaje.classList.add("");
      break;
      case "700":
      mensaje.textContent = "El numero 700 esta en el segundo rango (500-800). ";
      mensaje.classList.add("");
      break;
      case "50":
      mensaje.textContent = "El numero 50 está antes de los rangos validos. ";
      mensaje.classList.add("");
      break;
      case "450":
      mensaje.textContent = "El numero 450 esta entre los rangos (301 - 499 -NO VALIDO). ";
      mensaje.classList.add("");
      break;
      case "801":
      mensaje.textContent = "El numero 801 supera los rangosa validos. ";
      mensaje.classList.add("");
      break;
    default:
      mensaje.textContent = "⚠️ No ha seleccionado ninguna opción";
      mensaje.classList.add("vacio");
      break;
  }
}



if (valor < 100) {
  resultado.textContent = `El número ${valor} está ANTES de los rangos.`;
  resultado.classList.add("antes");
} else if (valor >= 100 && valor <= 300) {
  resultado.textContent = `El número ${valor} está en el PRIMER rango (100 - 300).`;
  resultado.classList.add("primer-rango");
} else if (valor > 300 && valor < 500) {
  resultado.textContent = `El número ${valor} está ENTRE los rangos (no válido).`;
  resultado.classList.add("entre");
} else if (valor >= 500 && valor <= 800) {
  resultado.textContent = `El número ${valor} está en el SEGUNDO rango (500 - 800).`;
  resultado.classList.add("segundo-rango");
} else {
  resultado.textContent = `El número ${valor} SUPERA los rangos.`;
  resultado.classList.add("supera");
}
 
