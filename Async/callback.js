// ......ASYNC programming
function aa(){
    console.log('first');
}

setTimeout(aa,2000); //asynchronous function

// setTimeout(()=>{
//     console.log("Second");
// },4000); //asynchronous function

// setInterval(() => {       //Repeats the same instruction repeadtely
//     console.log("from interval")
// }, 2000);



let count=0;
let id=setInterval(() => {
    console.log("from interval");
    count++;
    if(count===5)
    {
        clearInterval(id)
    }
}, 1000);






