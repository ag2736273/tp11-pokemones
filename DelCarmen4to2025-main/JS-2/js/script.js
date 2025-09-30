let pokemones = [
  { nombre: "Pikachu", tipo: "Eléctrico", nivel: 12, hp: 35 },
  { nombre: "Charmander", tipo: "Fuego", nivel: 10, hp: 39 },
  { nombre: "Squirtle", tipo: "Agua", nivel: 9, hp: 44 },
  // Aquí los dos nuevos pokemones
  { nombre: "Bulbasaur", tipo: "Planta", nivel: 7, hp: 45 },
  { nombre: "Eevee", tipo: "Normal", nivel: 5, hp: 50 }
];


function mostrarPokemones() {
  console.table(pokemones);
  console.log("Nombres:", pokemones.map(p => p.nombre));
}

function cargarPokemon() {
  let nombre = prompt("Nombre:");
  let tipo = prompt("Tipo:");
  let nivel = parseInt(prompt("Nivel:"), 10);
  let hp = parseInt(prompt("HP:"), 10);
  pokemones.push({ nombre, tipo, nivel, hp });
}

function restarHP() {
  let nombre = prompt("¿A qué Pokémon le restamos HP?");
  let poke = pokemones.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
  if (poke) {
    let resta = parseInt(prompt("¿Cuántos HP restar?"), 10);
    poke.hp -= resta;
    if (poke.hp < 0) poke.hp = 0;
  } else {
    console.log("No se encontró ese Pokémon.");
  }
}

function menu() {
  let opcion;
  do {
    opcion = prompt("1. Mostrar\n2. Cargar\n3. Restar HP\n4. Salir");
    if (opcion === "1") mostrarPokemones();
    if (opcion === "2") cargarPokemon();
    if (opcion === "3") restarHP();
  } while (opcion !== "4");
}

menu();
