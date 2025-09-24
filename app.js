const formulario = document.querySelector(".formulario");
const dniContainer = document.getElementById("dni-container");

function cerrarModal() {
  const modal = document.getElementById("modal");
  modal.classList.replace("aparece", "escondido");
  dniContainer.classList.remove("blur");
}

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

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  let nombre = document.getElementById("nombre").value;
  let apellido = document.getElementById("apellido").value;
  let sexo = document.getElementById("sexo-lista").value;
  let numeroDni = document.getElementById("numero-dni").value;
  let ejemplar = document.getElementById("ejemplar").value;
  let fechaNacimiento = document.getElementById("fecha-nacimiento").value;
  let lugarNacimiento = document.getElementById("lugar-nacimiento").value;
  let fotoPersona = document.getElementById("foto-persona").files[0];
  let fotoFirma = document.getElementById("foto-firma").files[0];
  let fechaEmision = document.getElementById("fecha-emision").value;

  let fotoPersonaURL = URL.createObjectURL(fotoPersona);
  let fotoFirmaURL = URL.createObjectURL(fotoFirma);

  if (!validarNombreApellido(nombre)) {
    alert("El nombre no es válido");
    return;
  }
  if (!validarNombreApellido(apellido)) {
    alert("El apellido no es válido");
    return;
  }
  if (!validarDni(numeroDni)) {
    alert("El DNI no es válido");
    return;
  }
  if (!validarEjemplar(ejemplar)) {
    alert("El ejemplar debe ser una letra (A, B, C...)");
    return;
  }

  const modal = document.getElementById("modal");
  modal.classList.replace("escondido", "aparece");
  dniContainer.classList.toggle("blur");

  const contenido = document.getElementById("modal-main");

  const fechaEmisionDate = new Date(fechaEmision);

  fechaEmisionDate.setFullYear(fechaEmisionDate.getFullYear() + 10);

  const fechaVencimiento = fechaEmisionDate.toISOString().split("T")[0];

  contenido.innerHTML = `
      <img class="foto-persona" src="${fotoPersonaURL}" alt="Foto del titular" />

      <section class="personales">
        <p><strong>Nombre y Apellido:</strong> ${nombre + " " + apellido} </p>
        <p><strong>Sexo:</strong> ${sexo}</p>
        <p><strong>Número de Documento:</strong> ${numeroDni}</p>
        <p><strong>Ejemplar:</strong> ${ejemplar}</p>
        <p><strong>Fecha de Nacimiento:</strong> ${fechaNacimiento}</p>
        <p><strong>Lugar de Nacimiento:</strong> ${lugarNacimiento}</p>
        <p><strong>Fecha de Emisión:</strong> ${fechaEmision}</p>
        <p><strong>Fecha de Vencimiento:</strong> ${fechaVencimiento}</p>
        <p><strong>Número de Trámite:</strong> ${Math.floor(
          Math.random() * 1000000
        )}</p>
        <div class="firma">
            <p><strong>Firma:</strong></p>
            <img class="foto-firma" src="${fotoFirmaURL}" alt="Firma del titular" />
        </div>
      </section>
  `;
});

window.addEventListener("load", (e) => {
  fetchProvincias();
});


async function fetchProvincias() {
  try {
    await fetch("https://apis.datos.gob.ar/georef/api/provincias")
      .then((res) => res.json())
      .then((data) => {

        const selectProvincias = document.getElementById("lugar-nacimiento");

        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Seleccione una provincia";
        selectProvincias.appendChild(defaultOption);

        data.provincias.forEach((prov) => {
          const option = document.createElement("option");
          option.value = prov.nombre;
          option.textContent = prov.nombre;
          selectProvincias.appendChild(option);
        });

      });

  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
