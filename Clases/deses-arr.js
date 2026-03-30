const miFuncion =()=>{
    return ["ABC",123];
}
const [letras, numeros, juan]=miFuncion();
console.log(letras,numeros,juan);
const miFuncion2=(x)=>{
    let cont=0;
    return [
        x,
        (y)=>y%2==0,
        (y)=>{
            for(let i=0;i<=Math.sqrt(y);i++){
            if(y%i==0){
                return false;
            }
           return true;
            
        }
        }
    ]
}
const[x,y,z]=miFuncion2("pedrito");
console.log(x,y(6),z(12));