import persona,{a,b,c,saludo} from './impyexp.js'
import vector from './practica.js'
console.log(a,b,c,persona,saludo("pendejo"));
let cont=0;
for(let i = 0; i<persona.length; i++){
cont=cont+1;
}
console.log("el numero de personas en el verctor personas es: "+cont);
console.log(vector);