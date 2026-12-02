arr = [
    { id: 1, name: "Kriti", college: "ICT"},
    { id: 2, name: "raj", college: "OCEM"},
    { id: 3, name: "kiran", college: "CTC"}
]


const newarr = arr.map((element, index)=>{
    return { ...element, id: element.id ?? element + 10}
})

console.log(newarr)


function one(){}
// arrow function
const two =()=>{}

// anonomaous function
const ano = function (){}
const anoarr = ()=>{}

const parameter =(a, b)=>{return a+b}
console.log(parameter(10, 19))

const spar = (a, b, ...args)=>{
    const total = a+b;
    console.log(...args)
    return total;
}

console.log(spar(1,2,3,4,5,6,7,8,90,10,14))