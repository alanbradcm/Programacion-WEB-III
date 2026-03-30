let numero=[1,2,3,4,5,6,7,8,9,2,3,4,5]
let pares=[]
let impares=[]
let aux=0;
let aux2=0;
for(let i=0;i<numero.length;i++){
    if(numero[i]%2==0){
        pares[aux]=numero[i];
        aux++;
    }else{
        impares[aux2]=numero[i];
        aux2++;
    }
}
console.log("los numeros pares son: "+pares)
console.log("los numeros impares son: "+impares)