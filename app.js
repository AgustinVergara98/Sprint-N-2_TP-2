const mongoose = require('mongoose');

// Paso 1: Conectarse a la base de datos - GRUPO 10
mongoose.connect('mongodb+srv://Grupo-10:grupo10@cursadanodejs.ls9ii.mongodb.net/Node-js')
  .then(() => {
    console.log('Conexión exitosa a MongoDB - Grupo 10');
    console.log('Base de datos: Node-js');
    console.log('Colección: Grupo-10');
  })
  .catch(error => {
    console.error('Error al conectar a MongoDB:', error);
    process.exit(1); // Salir si hay error de conexión
  });

// Paso 2: Definir el esquema y modelo - CORREGIDO para Grupo-10
const superheroSchema = new mongoose.Schema({
  nombreSuperHeroe: { type: String, required: true },
  nombreReal: { type: String, required: true },
  edad: { type: Number, min: 0 },
  planetaOrigen: { type: String, default: 'Desconocido' },
  debilidad: String,
  poderes: [String],
  aliados: [String],
  enemigos: [String],
  createdAt: { type: Date, default: Date.now },
  creador: String
}, { collection: 'Grupo-10' }); // ✅ Cambiado a 'Grupo-10'

const SuperHero = mongoose.model('SuperHero', superheroSchema);

// Paso 3: Implementar métodos CRUD mejorados

// Método para insertar un superhéroe
async function insertSuperHero() {
  try {
    const hero = new SuperHero({
      nombreSuperHeroe: 'Spiderman',
      nombreReal: 'Peter Parker',
      edad: 25,
      planetaOrigen: 'Tierra',
      debilidad: 'Responsabilidad excesiva',
      poderes: ['Trepar paredes', 'Sentido arácnido', 'Super fuerza', 'Agilidad'],
      aliados: ['Ironman', 'Mary Jane'],
      enemigos: ['Duende Verde', 'Venom'],
      creador: 'TuNombre' // ⚠️ Cambia por tu nombre real
    });
    await hero.save();
    console.log('🦸 Superhéroe insertado:', hero.nombreSuperHeroe);
    return hero;
  } catch (error) {
    console.error('Error insertando superhéroe:', error.message);
  }
}

// Método para actualizar un superhéroe
async function updateSuperHero(nombreSuperHeroe) {
  try {
    const result = await SuperHero.updateOne(
      { nombreSuperHeroe: nombreSuperHeroe },
      { $set: { edad: 26 } }
    );
    console.log('Actualizado:', result.modifiedCount, 'documento(s)');
    return result;
  } catch (error) {
    console.error('Error actualizando superhéroe:', error.message);
  }
}

// Método para eliminar un superhéroe
async function deleteSuperHero(nombreSuperHeroe) {
  try {
    const result = await SuperHero.deleteOne({ nombreSuperHeroe: nombreSuperHeroe });
    console.log('Eliminado:', result.deletedCount, 'documento(s)');
    return result;
  } catch (error) {
    console.error('Error eliminando superhéroe:', error.message);
  }
}

// Método para buscar superhéroes por planetaOrigen
async function findSuperHeroes() {
  try {
    const heroes = await SuperHero.find({ planetaOrigen: 'Tierra' });
    console.log(`Encontrados ${heroes.length} superhéroe(s) de la Tierra:`);
    heroes.forEach(hero => {
      console.log(`   - ${hero.nombreSuperHeroe} (${hero.nombreReal})`);
    });
    return heroes;
  } catch (error) {
    console.error('Error buscando superhéroes:', error.message);
  }
}

// Método adicional: Listar TODOS los superhéroes
async function findAllSuperHeroes() {
  try {
    const heroes = await SuperHero.find();
    console.log(`Total de superhéroes: ${heroes.length}`);
    heroes.forEach(hero => {
      console.log(`   - ${hero.nombreSuperHeroe} | ${hero.edad} años | ${hero.planetaOrigen}`);
    });
    return heroes;
  } catch (error) {
    console.error('Error listando superhéroes:', error.message);
  }
}

// Función principal para ejecutar todas las operaciones en orden
async function main() {
  console.log('🚀 INICIANDO OPERACIONES CRUD - GRUPO 10\n');
  
  // Esperar a que se establezca la conexión
  await mongoose.connection.asPromise();
  
  console.log('1. INSERTANDO SUPERHÉROE...');
  await insertSuperHero();
  
  console.log('\n2. BUSCANDO SUPERHÉROES DE LA TIERRA...');
  await findSuperHeroes();
  
  console.log('\n3. LISTANDO TODOS LOS SUPERHÉROES...');
  await findAllSuperHeroes();
  
  console.log('\n4. ACTUALIZANDO EDAD DE SPIDERMAN...');
  await updateSuperHero('Spiderman');
  
  console.log('\n5. ELIMINANDO SPIDERMAN...');
  await deleteSuperHero('Spiderman');
  
  console.log('\n6. LISTA FINAL...');
  await findAllSuperHeroes();
  
  // Cerrar conexión después de 3 segundos
  setTimeout(async () => {
    await mongoose.connection.close();
    console.log('\n🔌 Conexión cerrada. ¡Programa terminado!');
  }, 3000);
}

// Ejecutar la función principal
main();