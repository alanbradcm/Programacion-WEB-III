const factorial = (n) =>{
    let f = 1;
    for(let i=1; i <=n;i++){
        f=f*i;
    }
    return f;
}
for(let i=1;i<=100;i++){
    console.log(i,": ", factorial(i));
}