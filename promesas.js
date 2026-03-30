function busqueda(e, personas, callback1, callback2){
    setTimeout(() =>{
        let n= personas.length;
        for(let i=0;i<n;i++){
            const{nombre}=personas[i];
            if(nombre == e){
                callback1();
                return;
            }
        }
        callback2();
    }, 2000); //2segundos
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
const funcionExito=() => console.log('exito');
const funcionNoExito=() => console.log('no exito');
busqueda('pedro', personas, funcionExito,funcionNoExito)