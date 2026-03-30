const v=[1,2,3,4,5];
/*
const x=[0];
const y=[1];
const z=[2];
*/

const miFuncion=()=>{
    return ["hola", 123, 
        (x)=> {
            if( x % 2 ==0){
                return true;
            }else{
                return false;
            }
        }

    ];
}

const[letras,numeros,num]=miFuncion();
console.log(letras,numeros,num(3));
