const curso=[
    {
        grado:"primero",
        nroestu:4
    },{
        grado:"segundo",
        nroestu:10
    },{
        grado:"tercero",
        nroestu:48
    },{
        grado:"cuarto",
        nroestu:488
    }
]
function calls(cursos,callback1,callback2,estudiantes){
    setTimeout(() => {
        let n=cursos.length;
        for(let i=0;i<n;i++){
            let {nroestu}=cursos[i];
            if(nroestu==estudiantes){
                callback1(estudiantes);
                return;
            }
        }
        callback2(estudiantes);
    }, 2000);
}
const callback1= (x)=>{
    console.log("existe el curso con :"+ x+ " estudiantes")
}
const callback2= (x)=>{
    console.log("no existe el curso con :"+ x+ " estudiantes")
}
calls(curso,callback1,callback2,30);