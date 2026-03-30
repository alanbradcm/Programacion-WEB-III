export const useState=(x)=>{
    return[x, 
        (nom)=>{
            if(nom=="rojo"){
                console.log("no me gusta el rojo")
            }else{
            if(nom=="azul"){
                console.log("no me gusta el azul")
            }else{
            if(nom=="verde"){
                console.log(" me gusta el verde")
            }else{
                console.log("si me gusta ese color");
            }
            }
            }
    }
        ]
}