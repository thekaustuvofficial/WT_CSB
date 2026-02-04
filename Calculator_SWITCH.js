const calculator = ()=>({
    add:(a,b)=>(a+b),
    sub:(a,b)=>(a-b),
    mul:(a,b)=>(a*b),
    div:(a,b)=>(b===0? "error aa gayi" : a/b),
})

// with return 
// const calculator1 = ()=>{
//     return{
//     add:(a,b)=>(a+b),
//     sub:(a,b)=>(a-b),
//     mul:(a,b)=>(a*b),
//     div:(a,b)=>(b===0? "error aa gayi" : a/b),

//     }

// }
let x=5;
let y=4;
choice=7;
switch(choice)
{
    case 1:
        
        console.log(calculator().add(x,y));
        break;
    case 2:
        
        console.log(calculator().sub(x,y));
        break;
    case 3:
        
        console.log(calculator().mul(x,y));
        break;
    case 4:
        
        console.log(calculator().div(x,y));
        break;
    default:
        console.log("ERROR AA GAYI");

}
// console.log(calculator().add(11,5));
// console.log(calculator1().mul(5,4));