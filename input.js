// This is good for terminal INPUT
// readline is module, require is for import
// all this is for the setup



const r1=require("readline").createInterface({
input: process.stdin,
output: process.stdout,
});

// (callback) function in another function
r1.question("Enter something: ", 
    (answer)=>{
        console.log("You Entered: ", answer);
        r1.close();
    });
// Function is assumedNODE -V
//  to be asynchronous
// now closing instance
// ASYNCHRONOUS PROGRAMMING