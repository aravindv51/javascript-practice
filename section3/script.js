/*
Function Basics

//function declaration and definition
function sayHello() {
    console.log("Hello world");
}

//function calling
sayHello();

function add(num1, num2) { //num1, num2 - parameters
    console.log(num1 + num2)
}

add(10, 9) //10, 9 arguments

function subtract(num1, num2) {
    return num1 - num2; //returning result from function

    console.log("this statement is after return and it wont execute")
}

const result = subtract(3, 9);
console.log(result, subtract(20, 5));
*/

/* 
Params and Arguments

//default parameters
function registerUser(user = "Aravind") {
    return user + ' is registered';
}

//console.log(user); - this gives error "user is not defined" as user variable scope is limited to the function

console.log(registerUser("aravind"));
//console.log(registerUser()) - //without default parameters, it shows undefined is registered

//Rest Params
function sum(...numbers) {
    let total = 0;
    for(const num of numbers) {
        total += num;
    }
    return total
}

console.log(sum(1,2,3,4));
//all these arguments, were stored in array called numbers. we can pass any no. of arguments as we want

//Objects as Params
function loginUser(user) {
    return `The user ${user.name} with the id of ${user.id} is logged in`;
}

const user = {name: "aravind", id: "24m0758"}
console.log(loginUser(user));

console.log(loginUser({name: "virat", id: 18}));

//Arrays as params
function getRandom(arr) {
    const randomIndex = Math.floor(Math.random() * arr.length);
    const item = arr[randomIndex];
    console.log(item);
}

getRandom([1,2,3,4,5,6,7,8,9])
*/

/* Global and Function Scope */


/* 

Declaration vs Expression 


console.log(addDollarSign(400));
//above statement still works because of a concept called function hoisting.
//even though we are invoking function above its defintion, javascript uses function hoisting before running, where all the function declarations will come to top of the page.

//function declaration
function addDollarSign(value) {
    return '$' + value;
}

console.log(addDollarSign(100));

console.log(addPlusSign(200));
//above statement does not work because function expressions cannot be hoisted. they should be called only after the function is defined

//Function expression
const addPlusSign = function (value) {
    return '+' + value;
}

console.log(addPlusSign(200));

//both function declaration and function expression are invoked in similar way, but the way the defined is different.
//function expression is basically a function assigned to a variable.
*/

/* Arrow functions 
    // function add(a, b) {
    //     return a+b;
    // }

const add = (a, b) => {
    return a+b;
};

//if there is only one statement, we can exclude parenthesis
// since we are not mentioning any thing in the statement, it is IMPLICITLY RETURN
const subtract = (a, b) => a - b;

//whenever we have single parameter, we dont need to have parenthesis around params too
//if u omit parenthesis wher there are more than one params, it causes error
const double = a => a*2;

console.log(add(1,2));
console.log(subtract(1,2));
console.log(double(10));

// returning an object
//since object also have the {}, to retunr object, we enclode function definition with ()
const createObj = () => ({
    name: "Aravind", age: 30
})

console.log(createObj());
*/

/* Function Challenges */
// Challenge 1: take temperature in F and return it in C

// function getCelsius(num) {
//     return (num - 32) * 5 / 9;
// }

const getCelsius = num => (num-32)*5/9;
console.log(`${getCelsius(32)} \xB0C`);


//Challenge 2: take array of numbers and return the max and min of array as an object
const minMax = (...array) => ({
    min: Math.min(...array),
    max: Math.max(...array)
})

console.log(minMax(1,2,3,4,5,6,7));

//Challenge 3: IIFE
