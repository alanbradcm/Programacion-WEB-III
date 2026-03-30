const persona=[
    {
        nombre:"alan",
        nota:22
    },{
        nombre:"alan",
        nota:22
    },{
        nombre:"jorge",
        nota:55
    },{
        nombre:"alan",
        nota:22
    }

];
function verifica(personas,callback1,callback2){
    setTimeout(()=>{
        let n=personas.length;
        for(let i=0;i<n;i++){
            const {nombre}=persona[i];
            if(nombre=="alan"){
                callback1();

                return
            }
        }
        callback2();
    }
    ,2000);
}
function mostrar(persona {x}){
    console.log(x);
}
    

const funcionamientoExito= ()=> console.log("Existe el nombre ");
const funcionamientoNoExito= ()=> console.log("No exito");
verifica(persona, funcionamientoExito,funcionamientoNoExito);