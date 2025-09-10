// basic contral flow

const bouncer = (age)=>{
    
    if ( age >= 18 ) {
        return "Adult";
    } else { // not a condition, a catch all
        return "Minor";
    }
}

console.log(bouncer(21));
console.log(bouncer(12));
console.log(bouncer(18));

// else if chain

const letterGrade = (score) =>{
    if (score >= 90) {
        return "A";
    }else if ( score >= 80 ) {
        return "B";
    }else if ( score >= 70 ) {
        return "C";
    }else {
        return "F";
    }
}

console.log(letterGrade(93));
console.log(letterGrade(87));
console.log(letterGrade(74));
console.log(letterGrade(65));

//Switch Statement

const getDayName = (dayNumber) => {
    switch(dayNumber){
        case 1: 
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4: 
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        case 7:
            return "Sunday";
        default: 
            return "Invalid Day";
    }
}

console.log(getDayName(5));
console.log(getDayName(10));

// Ternary Operator (inline if statement)
// True condition ?  True output : False output
const getForcast = ( temp ) => {
    return temp >= 70 ? "Warm" : "Cold";
}

console.log(getForcast(65));
console.log(getForcast(85));

const getForcast2 = ( temp ) => {
    return temp >= 70 ? "Warm" : temp>=55 ? "Cool": "Cold";
}

console.log(getForcast(44));
console.log(getForcast(64));
console.log(getForcast(83));

//Trutyh and Falsey
const checkTruthy = (value) => {
    if (value){
        return "Truthy";
    } else {
        return "False"
    }
}

console.log(checkTruthy(0));  //False
console.log(checkTruthy("A"));  //Truthy
console.log(checkTruthy(5));  //Truthy
console.log(checkTruthy([]));  //Truthy
