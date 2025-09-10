console.log("Hello from JS");

// function declaration (hoisted)
function firstFunc(){
    return 'Hello World';
};

console.log(firstFunc());

//parameters ()
function greet(name){
    return 'Hello ${name}'
}

console.log(greet('Dylan'));

console.log(greet('Dylan'));  // argument (Dylan) vs parameter (name). 
console.log(greet("Barnie"));

//function expressions. --  more modern than declarations
const greetEpression = function(name){
    return `Hello ${name}`;
};

console.log(greetEpression('Billy'));

//Arrow Function: most modern. DO THIS ONE
const greetArrow = (firstname, lastname) =>{
    return `Hello ${firstname} ${lastname}`;
};

console.log(greetArrow('Frank',"Lastname"));

//short hand Arrow Function

const greetShort = name => `Hello ${name}`;
console.log(greetShort('Short hand Arrow'));

const greetShort1 = (a,b) => a + b;
console.log(greetShort1(1, 2));
