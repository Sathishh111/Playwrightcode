// let a=5;
// let b=10;

// console.log(a+b);

// Decalre multiple varaible in a single line.
// let c=5, d=10 ;
// console.log(c+d);

// using functions
// function add(a,b){
//     return a+b;
// }

// console.log(add(5,10));

// using function arrow

// const add = (a,b) => a+b ;

// console.log(add(5,10));

//using anonymous function

// const add = function(a,b){

//     console.log(a+b);
// }

// add(5,10);

// call back

function addition(a,b){

    return a+b;
}

function subtraction(c,d){
    return c-d;
    
}

function multiplication(a1,b1){
    return a1*b1;
}


function calculate(setback){
   let value =  setback(10,20);
   console.log(value);
}

calculate(addition);
calculate(subtraction);
calculate(multiplication);