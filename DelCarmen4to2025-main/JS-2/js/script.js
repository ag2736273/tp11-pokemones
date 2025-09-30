// Array de pokemones precargados
let pokemones = [
  { nombre: "Pikachu", tipo: "Eléctrico", nivel: 12, hp: 35 },
  { nombre: "Charmander", tipo: "Fuego", nivel: 10, hp: 39 },
  { nombre: "Squirtle", tipo: "Agua", nivel: 9, hp: 44 }
];

function mostrarMenu() {
  let opcion = prompt(
    "¿Qué deseas hacer?\n1. Mostrar Pokemones\n2. Cargar un nuevo Pokemon\n3. Restar HP a un Pokemon\n4. Salir"
  );

  if (opcion === "1") {
    console.log("Pokemones cargados:", pokemones);
    console.log("Lista de nombres:", pokemones.map(p => p.nombre));
    mostrarMenu();
  }

  else if (opcion === "2") {
    let nombre = prompt("Ingrese nombre del Pokémon:");
    let tipo = prompt("Ingrese tipo del Pokémon:");
    let nivel = parseInt(prompt("Ingrese nivel del Pokémon:"));
    let hp = parseInt(prompt("Ingrese HP del Pokémon:"));

    let nuevoPokemon = { nombre, tipo, nivel, hp };
    pokemones.push(nuevoPokemon);

    console.log("Pokemon agregado:", nuevoPokemon);
    console.log("Pokemones cargados:", pokemones);
    console.log("Lista de nombres:", pokemones.map(p => p.nombre));

    let continuar = prompt("¿Desea agregar otro? (si/no)");
    if (continuar.toLowerCase() === "si") {
      opcion = "2"; // vuelve a la opción de cargar
    }
    mostrarMenu();
  }

  else if (opcion === "3") {
    let nombre = prompt("Ingrese el nombre del Pokémon al que quiere restar HP:");
    let pokemon = pokemones.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());

    if (pokemon) {
      let resta = parseInt(prompt("¿Cuánto HP desea restarle?"));
      pokemon.hp -= resta;
      console.log(`Se restó ${resta} HP a ${pokemon.nombre}. HP actual: ${pokemon.hp}`);
    } else {
      console.log("Pokémon no encontrado.");
    }

    console.log("Pokemones cargados:", pokemones);
    console.log("Lista de nombres:", pokemones.map(p => p.nombre));
    mostrarMenu();
  }

  else if (opcion === "4") {
    console.log("Saliendo del programa...");
  }

  else {
    console.log("Opción no válida.");
    mostrarMenu();
  }
}

// Ejecutar menú
mostrarMenu();
