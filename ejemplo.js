const persona={
    nombre: "juan",
    apellido: "peres",
    edad :25
}
const miFuncion = (x) =>{
    const {nombre:a,apellido:b,edad}=x;
    return {
        nom:a+" "+"perez",
        ed:edad+1
    }
}
const{nom,ed}=miFuncion(persona);
console.log(nom,ed);