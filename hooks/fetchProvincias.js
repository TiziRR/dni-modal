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