const vector= [15,15,15,15,15,15,15,"a","b",persona= {
    nombre:"JORGE",apellido:"saturno"
}]
const vector2=[]
let cont=0;
for(let i=0;i<vector.length;i++){
    if(vector[i]==15){
        cont++;
    }else{
        vector2[i]=vector[i+1]
        if(vector2.length>vector.length){
            vector2[i+1]="soy el limite"
        }
    }

}
console.log("el numero total de personas con 15 años es: "+cont);

console.log(vector);
console.log(vector2)
