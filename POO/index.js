class Encuesta {
  constructor(pregunta, opciones) {
    this.pregunta = pregunta;
    this.opciones = opciones;
    this.votos = new Array(opciones.length).fill(0);
  }

  votar(opcion) {
    if (opcion >= 0 && opcion < this.opciones.length) {
      this.votos[opcion]++;
    } else {
      alert("⚠️ Opción inválida. Intenta de nuevo.");
    }
  }

  mostrarResultados() {
    let resultados = `📊 Resultados de la encuesta:\n\n${this.pregunta}\n`;
    this.opciones.forEach((opcion, index) => {
      resultados += `${index + 1}️⃣ ${opcion}: ${this.votos[index]} votos 🗳️\n`;
    });
    alert(resultados);
  }
}

class SistemaVotaciones {
  constructor() {
    this.encuestas = [];
  }

  crearEncuesta() {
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

    this.encuestas.push(new Encuesta(pregunta, opciones));
    alert("🎉 Encuesta creada con éxito ✅");
  }

  votar() {
    if (this.encuestas.length === 0) {
      let crear = prompt("🚫 No hay encuestas creadas todavía.\n¿Quieres crear tu primera encuesta?\n1️⃣ Sí\n2️⃣ No");
      if (crear === "1") this.crearEncuesta();
      return;
    }

    let menu = "🗳️ Selecciona una encuesta:\n";
    this.encuestas.forEach((encuesta, index) => {
      menu += `${index + 1}️⃣ ${encuesta.pregunta}\n`;
    });
    menu += `${this.encuestas.length + 1}️⃣ Volver al menú principal\n${this.encuestas.length + 2}️⃣ Salir`;

    let eleccion = parseInt(prompt(menu));
    if (isNaN(eleccion) || eleccion < 1 || eleccion > this.encuestas.length + 2) {
      alert("⚠️ Opción inválida.");
      return;
    }

    if (eleccion === this.encuestas.length + 1) return;
    if (eleccion === this.encuestas.length + 2) return alert("👋 Gracias por usar el sistema. Adiós.");

    let encuesta = this.encuestas[eleccion - 1];
    let opcionesMenu = `❓ ${encuesta.pregunta}\n`;
    encuesta.opciones.forEach((opcion, index) => {
      opcionesMenu += `${index + 1}️⃣ ${opcion}\n`;
    });

    let voto = parseInt(prompt(opcionesMenu));
    encuesta.votar(voto - 1);
    alert("✅ ¡Tu voto ha sido registrado!");
  }

  verResultados() {
    if (this.encuestas.length === 0) {
      let crear = prompt("🚫 No hay encuestas creadas todavía.\n¿Quieres crear una?\n1️⃣ Sí\n2️⃣ No");
      if (crear === "1") this.crearEncuesta();
      return;
    }

    let menu = "📊 Selecciona una encuesta para ver resultados:\n";
    this.encuestas.forEach((encuesta, index) => {
      menu += `${index + 1}️⃣ ${encuesta.pregunta}\n`;
    });
    menu += `${this.encuestas.length + 1}️⃣ Volver al menú principal\n${this.encuestas.length + 2}️⃣ Salir`;

    let eleccion = parseInt(prompt(menu));
    if (isNaN(eleccion) || eleccion < 1 || eleccion > this.encuestas.length + 2) {
      alert("⚠️ Opción inválida.");
      return;
    }

    if (eleccion === this.encuestas.length + 1) return;
    if (eleccion === this.encuestas.length + 2) return alert("👋 Gracias por usar el sistema. Adiós.");

    this.encuestas[eleccion - 1].mostrarResultados();
  }

  iniciar() {
    let salir = false;
    while (!salir) {
      let opcion = prompt(
        "🎉 BIENVENIDO A NUESTRO SISTEMA DE VOTACIONES (POO)🎉\n\n" +
        "1️⃣ Crear encuesta\n" +
        "2️⃣ Votar\n" +
        "3️⃣ Ver resultados\n" +
        "4️⃣ Salir\n\n👉 Ingresa una opción:"
      );

      switch (opcion) {
        case "1":
          this.crearEncuesta();
          break;
        case "2":
          this.votar();
          break;
        case "3":
          this.verResultados();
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
}

const sistema = new SistemaVotaciones();
sistema.iniciar();
