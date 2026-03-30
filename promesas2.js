function busqueda(e, personas){
    return new Promise((resolve, reject) =>{
        setTimeout(() =>{
        let n= personas.length;
        for(let i=0;i<n;i++){
            const{nombre}=personas[i];
            if(nombre == e){
                resolve('exito')
            }
        }reject('no exito')
    }, 2000); //2segundos
    });
}
const personas =[
    {
        nombre: 'juan',
        edad:20
    },{
        nombre: 'juan2',
        edad:20
    },{
        nombre: 'juan4',
        edad:20
    },{
        nombre: 'juan3',
        edad:20
    }
]
busqueda('juan', personas)
    .then((mensaje)=> console.log(mensaje))
    .catch((mensaje)=> console.log(mensaje))
