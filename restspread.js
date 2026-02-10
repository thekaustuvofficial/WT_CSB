// // ... is rest operator, collects multiple values and converts into array
// function add(...numbers){
    
//     let total=0;
//     for(let i in numbers){
//         {
//             total=total+numbers[i];
//         }

//         OR
//         //  for(let i of numbers){
//         // {
//         //     total=total+i;
//         // }

//     }
//     return total;

// }

// console.log(add(1,2,3,4,5,6,7,8));


// another use of rest operator
let a=[1,2,3,4,5,6,7,8];

let[first, sec,...last]=a;
console.log(first);
console.log(sec);
console.log(...last);  // REST ka ulta SPREAD 
// consoleole.log(a);

function test(...args){
    console.log(args);
}
let arr=[1,2,3];
test(...arr);
console.log(arr);