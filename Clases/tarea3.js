
const readline= require("readline");

class persona{
    constructor(xnombre,xedad){
       this.nombre=xnombre;
       this.edad=xedad;
    }
saludar(){
    console.log('Hola, mi nombre es: ${nombre}  y mi apellido es :  '+nombre)
}
}
let nombre;
let edad;
const r1 = readline.createInterface({
        input: process.stdin,
        output: process.stdout
});
r1.question("ingresa tu nombre:", (nombre)=>{
    const persona1= new persona(nombre, parseInt(edad));
    persona1.saludar();
    r1.close();
}

)
