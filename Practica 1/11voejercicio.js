const obtenerUsuario = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(" Usuario encontrado: Alan");
            resolve({ id: id, nombre: "Alan" });
        }, 1000);
    });
};
const obtenerPedidos = (usuario) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`2. Pedidos obtenidos para ${usuario.nombre}`);
            resolve(["Laptop", "Teclado Mecánico"]);
        }, 1000);
    });
};

obtenerUsuario(101)
       .catch(error => {
        .then(pedidos => {
        // El resultado de la anterior llega aquí
        return procesarPago(pedidos);
    })
        console.error("Hubo un error en el proceso:", error);
    });