const persona1 = {nombre:"a",apellido:"b",edad:22}
const persona2 = {nombre:"a",apellido:"2",edad:22}
const persona3 = {nombre:"a",apellido:"b",edad:22}

function miFunction(x){
    if(x>19 && x<31){
        return x;
    }else{
        return 0;
    }
}
const vec = [];
vec[0]=persona1;
vec[1]=persona2;
vec[2]=persona3;
let aux2=0;
for(let i=0;i<vec.length;i++){
    aux2=aux2+miFunction(vec[i].edad);    
}
console.log("la suma de las edades es" +aux2);
