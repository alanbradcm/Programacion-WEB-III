const sumarCallback = (a, b, callback) => {
    setTimeout(() => {
        if (typeof a !== 'number' || typeof b !== 'number') {
            return callback("Error: Deben ser números"); 
        }
        callback(null, a + b); 
    }, 1000);
};
const sumarPromesa = (a, b) => {
    return new Promise((resolve, reject) => {
        sumarCallback(a, b, (err, resultado) => {
            if (err) {
                return reject(err); 
            }
            resolve(resultado);
        });
    });
};
sumarPromesa(10, 20)
    .then(suma => console.log("La suma es:", suma))
    .catch(err => console.error(err));

