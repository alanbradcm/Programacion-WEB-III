// 1. Funciones usando Callbacks tradicionales
const obtenerUsuario = (id, callback) => {
    setTimeout(() => {
        console.log("1. Usuario encontrado: Alan");
        callback(null, { id: id, nombre: "Alan" }); 
    }, 1000);
};

const obtenerPedidos = (usuario, callback) => {
    setTimeout(() => {
        console.log(`2. Pedidos obtenidos para ${usuario.nombre}`);
        callback(null, ["Laptop", "Teclado Mecánico"]);
    }, 1000);
};

const procesarPago = (pedidos, callback) => {
    setTimeout(() => {
        console.log(`3. Procesando pago de: ${pedidos.join(", ")}`);
        callback(null, { estado: "Éxito", total: 1500 });
    }, 1000);
};

obtenerUsuario(101, (errorUser, usuario) => {
    if (errorUser) {
        console.error("Error obteniendo usuario");
    } else {
        
        obtenerPedidos(usuario, (errorPedidos, pedidos) => {
            if (errorPedidos) {
                console.error("Error obteniendo pedidos");
            } else {
                
                procesarPago(pedidos, (errorPago, confirmacion) => {
                    if (errorPago) {
                        console.error("Error en el pago");
                    } else {
                        console.log("Finalizado:", confirmacion);
                    }
                });
            }
        });
    }
});