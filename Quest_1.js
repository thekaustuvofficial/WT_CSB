

const ans =(a)=>({
    isEven: a%2===0? "Even": "Odd"
})

console.log(ans(5).isEven);

const ans2=(a)=>{
    reverse: return a.reverse;
    for (let i in a)
    {
        b=b+i;
    }
    return a.reverse;
}

console.log(ans2("HI"));

console.log(ans(5).isEven);


const ans3 =(a)=>({
    averageMarks:a>=40? "Pass": "Fail"
})

const ans4 =(...a)=>({
    averageMarks:({
        for (let i of a)
            {
            }
            a>=40? "Pass": "Fail"
    })
})

console.log(ans3(60).averageMarks);
