function validarNombreApellido(t) {
  const nombreLimpio = t.trim().replace(/\s+/g, " ").normalize("NFC");
  const regex = /^[\p{L}\p{M}]+(?:[ '\-][\p{L}\p{M}]+)*$/u;
  return regex.test(nombreLimpio);
}

function validarDni(dni) {
  const dniLimpio = dni.trim().replace(/\s+/g, "");
  const regex = /^[0-9]{7,8}$/;
  return regex.test(dniLimpio);
}

function validarEjemplar(ejemplar) {
  const ejemplarLimpio = ejemplar.trim().replace(/\s+/g, "");
  const regex = /^[a-zA-Z]{1}$/;
  return regex.test(ejemplarLimpio);
}