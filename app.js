const formulario = document.querySelector(".formulario");
const dniContainer = document.getElementById("dni-container")

function cerrarModal() {
  const modal = document.getElementById("modal");
  modal.classList.replace("aparece", "escondido");
  dniContainer.classList.remove("blur")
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

  const modal = document.getElementById("modal");

  modal.classList.replace("escondido", "aparece");
  dniContainer.classList.toggle("blur")

  const contenido = document.getElementById("modal-main");

  contenido.innerHTML = `
      <img class="foto-persona" src="${fotoPersonaURL}" alt="Foto del titular" />

      <section class="personales">
        <p><strong>Nombre y Apellido:</strong> ${nombre + ' ' + apellido} </p>
        <p><strong>Sexo:</strong> ${sexo}</p>
        <p><strong>Número de Documento:</strong> ${numeroDni}</p>
        <p><strong>Ejemplar:</strong> ${ejemplar}</p>
        <p><strong>Fecha de Nacimiento:</strong> ${fechaNacimiento}</p>
        <p><strong>Lugar de Nacimiento:</strong> ${lugarNacimiento}</p>
        <p><strong>Fecha de Emisión:</strong> ${fechaEmision}</p>
        <p><strong>Fecha de Vencimiento:</strong> ${fechaEmision + 10}</p>
        <p><strong>Número de Trámite:</strong> ${Math.floor(Math.random() * 1000000)}</p>
        <div class="firma">
            <p><strong>Firma:</strong></p>
            <img class="foto-firma" src="${fotoFirmaURL}" alt="Firma del titular" />
        </div>
      </section>
  `;
});


      
