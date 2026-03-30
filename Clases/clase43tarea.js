const miFuncion  =(x)=>{
    return[x,
        (r)=>{
            console.log(`hola $(r)`)
        }
        ]
} 
const[texto,setNombre] = miFuncion("xyz");
console.log(texto)
setNombre("juan")
