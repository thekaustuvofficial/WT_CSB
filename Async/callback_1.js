

function roll(num,time,next)
{
    setTimeout(() => {
        console.log("Roll no is "+num);
        if(next) next();
    }, time*1000);
}

roll(12212,4, ()=>{
    console.log("Pls Wait");
    
    roll (12312,2, ()=>{
        console.log("Pls Wait"),1;
        

        roll(12412, 1,()=>
        console.log("Pls Wait"));
        roll(1231,0);
        
    });
});