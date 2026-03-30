
const personas=[
    {
        nombre:"pedrito1",
        edad:25,
        tamaño:301
    },{
        nombre:"pedrito2",
        edad:25,
        tamaño:303
    },{
        nombre:"pedrito3",
        edad:25,
        tamaño:300
    },
]
function tamaño(e,personas){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            let n=personas.length;
            for(let i=0;i<n;i++){
                let {tamaño}=personas[i];
                let {nombre}= personas[i];
                if(tamaño==e){
                   resolve('el nombre del estudiantes es: '+nombre) 
                }
            }
            reject('no existe estudiante de ese tamaño: '+ e)
        },3000);
    }
)
}
tamaño(350,personas)
    .then((mensaje)=> console.log(mensaje))
    .catch((mensaje)=> console.log(mensaje))