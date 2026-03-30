let palabra="aalaa";
let aux="";
esigual(palabra)

function esigual(pal){
    let ori=pal.length
    for(let i=ori-1;i>=0;i--){
    aux=aux+pal[i];
    }
    if(pal==aux){
        console.log("la palabra :"+pal+"  es palindroma")
    }else{
        console.log("la palabra :"+aux+" no es palindroma")
    }
}