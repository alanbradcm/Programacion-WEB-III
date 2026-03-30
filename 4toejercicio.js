//Crear una función que reciba un arreglo de números y devuelva el número mayor y el 
//menor, en un objeto.
let aux=0;
let aux2=9999;
let obj = miFuncion([1,2,3,99,-1,4,5]);

function miFuncion(x){
    for(let i=0;i<x.length;i++){
        if(aux < x[i]){
            aux=x[i]
        }
    }
    for(let j=0;j<x.length;j++){
        if(aux2>x[j]){
            aux2=x[j]
        }
    }
    console.log("numero mayor: "+aux+ " numero menor: "+aux2)
}