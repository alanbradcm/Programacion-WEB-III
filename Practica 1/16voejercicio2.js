import { persona, obtenerPerfil } from './16voejercicio1.js';
console.log(`Hola, mi nombre es ${persona.nombre} y tengo ${persona.edad} años.`);
async function mostrarInfo() {
    try {
        console.log("Cargando perfil...");
        const datos = await obtenerPerfil();
        console.log("Perfil cargado:", datos);
    } catch (error) {
        console.error("Hubo un error", error);
    }
}
mostrarInfo();