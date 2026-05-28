const URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSOuRoDP5tMU56WnoMsaGyZrPgak-HxMvnGxA_hGNV6N_NZsxjAN4edaderQEYDyWVEw7bdXzjHzhRp/pub?gid=0&single=true&output=csv";

fetch(URL)
  .then((response) => response.text())
  .then((csv) => {
    console.log("CSV recibido:");
    console.log(csv);

    const lineas = csv.trim().split("\n");

    const datos = {};

    // Saltamos el encabezado
    for (let i = 1; i < lineas.length; i++) {
      const linea = lineas[i].trim();

      if (!linea) continue;

      const primeraComa = linea.indexOf(",");

      if (primeraComa === -1) continue;

      const rifa = linea.substring(0, primeraComa).trim().toLowerCase();

      const vendidosTexto = linea
        .substring(primeraComa + 1)
        .replaceAll('"', "")
        .trim();

      datos[rifa] = vendidosTexto
        .split(",")
        .map((numero) => parseInt(numero.trim()))
        .filter((numero) => !isNaN(numero));
    }

    console.log("Datos procesados:");
    console.log(datos);

    crearRifa("ninja", 30, datos.ninja || []);

    crearRifa("sony", 25, datos.sony || []);

    crearRifa("echo", 30, datos.echo || []);
  })
  .catch((error) => {
    console.error("Error al cargar CSV:", error);
  });

function crearRifa(nombre, totalNumeros, vendidos) {
  const grid = document.getElementById(`${nombre}-grid`);

  if (!grid) {
    console.error(`No existe el contenedor ${nombre}-grid`);
    return;
  }

  // Limpia el contenido anterior
  grid.innerHTML = "";

  let vendidosCount = 0;

  for (let numero = 1; numero <= totalNumeros; numero++) {
    const div = document.createElement("div");

    div.classList.add("numero");

    div.textContent = numero;

    if (vendidos.includes(numero)) {
      div.classList.add("vendido");
      vendidosCount++;
    } else {
      div.classList.add("disponible");
    }

    grid.appendChild(div);
  }

  const disponibles = totalNumeros - vendidosCount;

  const vendidosSpan = document.getElementById(`${nombre}-vendidos`);

  const disponiblesSpan = document.getElementById(`${nombre}-disponibles`);

  if (vendidosSpan) {
    vendidosSpan.textContent = vendidosCount;
  }

  if (disponiblesSpan) {
    disponiblesSpan.textContent = disponibles;
  }

  console.log(
    `${nombre}: ${vendidosCount} vendidos, ${disponibles} disponibles`,
  );
}
