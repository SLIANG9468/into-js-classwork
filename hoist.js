console.log(hoistedFunction())//can still print "I'm hoisted"

function hoistedFunction(){//ES5
    return "I'm hoisted";
}

console.log(notHoisted());

const notHoisted = function(){  //ES6
    return " I'm not hoisted";
};

//var Variable are hoisted but not initialized
var hoistedVar = "I'm Hoisted";  //ES5

let letVar = "Not hoisted". //ES6
console.log(letVar);