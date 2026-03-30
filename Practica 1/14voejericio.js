const Promesa = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Datos de Alan cargados");
        }, 1000);
    });
};
const Callback = (id, callback) => {
    Promesa(id)
        .then(resultado => {
            callback(null, resultado);
        })
        .catch(error => {
            callback(error, null);
        });
};

Callback(101, (err, data) => {
    if (err) {
        console.log("Error:", err);
        return;
    }
    console.log("Resultado:", data);
});