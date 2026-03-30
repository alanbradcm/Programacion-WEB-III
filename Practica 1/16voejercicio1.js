export const persona = {
    nombre: "Alan",
    edad: 24
};
export const obtenerPerfil = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(persona);
        }, 500);
    });
};