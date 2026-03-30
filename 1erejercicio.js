let palabra="aaeeiioouuuu";
let a=0,e=0,i=0,o=0,u=0,consonante=0;
for(let j=0;j<palabra.length;j++){
    if(palabra[j]=="a"){
        a++;
    }else{
        if(palabra[j]=="e"){
            e++;
        }else{
            if(palabra[j]=="i"){
                i++;
            }else{
                if(palabra[j]=="o"){
                    o++;
                }else{
                    if(palabra[j]=="u"){
                        u++;
                    }else{
                        consonante++;
                    }
                }

            }
        }
    }
}
console.log("las a: "+a+" las e: "+e+" las i: "+i+"las o: "+o+" las u: "+u+" las letras son: "+ consonante);