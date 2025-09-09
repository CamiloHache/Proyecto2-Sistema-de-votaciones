let encuestas = [];

function crearEncuesta() {
  let pregunta = prompt("📝 Ingresa la pregunta de la encuesta:");
  let numOpciones = parseInt(prompt("🔢 ¿Cuántas opciones tendrá la encuesta? (mínimo 2)"));

  if (isNaN(numOpciones) || numOpciones < 2) {
    alert("⚠️ Debes ingresar al menos 2 opciones.");
    return;
  }

  let opciones = [];
  for (let i = 0; i < numOpciones; i++) {
    let opcion = prompt(`👉 Ingresa la opción ${i + 1}:`);
    opciones.push(opcion);
  }

  let votos = new Array(opciones.length).fill(0);
  encuestas.push({ pregunta, opciones, votos });
  alert("🎉 Encuesta creada con éxito ✅");
}

function votar() {
  if (encuestas.length === 0) {
    let crear = prompt("🚫 No hay encuestas creadas todavía.\n¿Quieres crear tu primera encuesta?\n1️⃣ Sí\n2️⃣ No");
    if (crear === "1") crearEncuesta();
    return;
  }

  let menu = "🗳️ Selecciona una encuesta:\n";
  encuestas.forEach((encuesta, index) => {
    menu += `${index + 1}️⃣ ${encuesta.pregunta}\n`;
  });
  menu += `${encuestas.length + 1}️⃣ Volver al menú principal\n${encuestas.length + 2}️⃣ Salir`;

  let eleccion = parseInt(prompt(menu));
  if (isNaN(eleccion) || eleccion < 1 || eleccion > encuestas.length + 2) {
    alert("⚠️ Opción inválida.");
    return;
  }

  if (eleccion === encuestas.length + 1) return;
  if (eleccion === encuestas.length + 2) return alert("👋 Gracias por usar el sistema. Adiós.");

  let encuesta = encuestas[eleccion - 1];
  let opcionesMenu = `❓ ${encuesta.pregunta}\n`;
  encuesta.opciones.forEach((opcion, index) => {
    opcionesMenu += `${index + 1}️⃣ ${opcion}\n`;
  });

  let voto = parseInt(prompt(opcionesMenu));
  if (voto >= 1 && voto <= encuesta.opciones.length) {
    encuesta.votos[voto - 1]++;
    alert("✅ ¡Tu voto ha sido registrado!");
  } else {
    alert("⚠️ Opción inválida.");
  }
}

function verResultados() {
  if (encuestas.length === 0) {
    let crear = prompt("🚫 No hay encuestas creadas todavía.\n¿Quieres crear una?\n1️⃣ Sí\n2️⃣ No");
    if (crear === "1") crearEncuesta();
    return;
  }

  let menu = "📊 Selecciona una encuesta para ver resultados:\n";
  encuestas.forEach((encuesta, index) => {
    menu += `${index + 1}️⃣ ${encuesta.pregunta}\n`;
  });
  menu += `${encuestas.length + 1}️⃣ Volver al menú principal\n${encuestas.length + 2}️⃣ Salir`;

  let eleccion = parseInt(prompt(menu));
  if (isNaN(eleccion) || eleccion < 1 || eleccion > encuestas.length + 2) {
    alert("⚠️ Opción inválida.");
    return;
  }

  if (eleccion === encuestas.length + 1) return;
  if (eleccion === encuestas.length + 2) return alert("👋 Gracias por usar el sistema. Adiós.");

  let encuesta = encuestas[eleccion - 1];
  let resultados = `📊 Resultados de la encuesta:\n\n${encuesta.pregunta}\n`;
  encuesta.opciones.forEach((opcion, index) => {
    resultados += `${index + 1}️⃣ ${opcion}: ${encuesta.votos[index]} votos 🗳️\n`;
  });
  alert(resultados);
}

function iniciar() {
  let salir = false;
  while (!salir) {
    let opcion = prompt(
      "🎉 BIENVENIDO A NUESTRO SISTEMA DE VOTACIONES (PF)🎉\n\n" +
      "1️⃣ Crear encuesta\n" +
      "2️⃣ Votar\n" +
      "3️⃣ Ver resultados\n" +
      "4️⃣ Salir\n\n👉 Ingresa una opción:"
    );

    switch (opcion) {
      case "1":
        crearEncuesta();
        break;
      case "2":
        votar();
        break;
      case "3":
        verResultados();
        break;
      case "4":
        alert("👋 Gracias por usar el sistema. ¡Hasta pronto!");
        salir = true;
        break;
      default:
        alert("⚠️ Opción inválida. Intenta de nuevo.");
    }
  }
}

iniciar();
