//crear una funcion que obtenga el promedio de las edades
//dado un vector de objetos
const personas = []; 
const llenar = (x) => {
    personas.push(x); 
    return personas;
}
const persona1 = { nombre: "alan", edad: 23 };
const persona2 = { nombre: "jorge", edad: 24 };
const persona3 = { nombre: "alan2", edad: 34 };
llenar(persona1);
llenar(persona2);
llenar(persona3);
let sum=0;
for(let i = 0; i < personas.length; i++) {
    console.log(personas[i]);
    sum=sum + personas[i].edad;
}
console.log("sumatoria de edades: " + sum);