// window.print("HI");
// document.write("HI");
console.log("HI");

const student ={
name:"abhishek" ,
age: 33,
address: {
    city:"Gzb",
    state: "UP"
}
}
console.log(student.name);
// const {name,age}=student;
const {name:stuname,age:stuage, address: {city}}=student;  //renaming

const {name:stuname1="amit",age:stuage2, address: {city1}}=student;// Pics up default value if we remove line 6 //renaming and changing default value

// document.write(student.name + " is my name and my age is "+ student.age);
// document.write( stuname1)
console.log(stuname1);

function displaystu({name,age}){ //auto destructuring using function definition
    console.log(`My name is ${name} and age is ${age}`);
}

displaystu(student);