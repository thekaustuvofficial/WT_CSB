const calculator = ()=>({
    add:(a,b)=>(a+b),
    sub:(a,b)=>(a-b),
    mul:(a,b)=>(a*b),
    div:(a,b)=>(b===0? "error aa gayi" : a/b),
})

// with return 
const calculator1 = ()=>{
    return{
    add:(a,b)=>(a+b),
    sub:(a,b)=>(a-b),
    mul:(a,b)=>(a*b),
    div:(a,b)=>(b===0? "error aa gayi" : a/b),

    }

}
console.log(calculator().add(11,5));
console.log(calculator1().mul(5,4));