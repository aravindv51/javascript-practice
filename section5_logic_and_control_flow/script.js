/*
    Lec 48: IF STATEMENTS

// syntax: if (expression) {code block}

if (true) {
    console.log("this is true");
}

if (false) {
    console.log("this is not true");
}

//we can use symbols like < , > , <=, >=, ==, !=, ===, !=== for expressions
const x = 10
const y = 5
if (x == y) {
    console.log(`${x} is equal to ${y}`);
} else {
    console.log(`${x} is not equal to ${y}`);
}

//blocks like if and else have their own scope 
if(x !== y) {
    const z = 20
    console.log(`${z} is 20`);
}

// console.log(z); // gives error if const or let variable, beacuse they are block scoped

//shorthand if
//for single line in block, we can omit parenthesis
//for multiple lines inside block, separate the lines with comma when you want to avoid parenthesis
if (x == y) 
    console.log(`${x} is equal to ${y}`),
    console.log("this will also executes");
else 
    console.log(`${x} is not equal to ${y}`),
    console.log("this will also executes");

// HOWEVER, YOU CAN USE COMMAS ONLY IN BETWEEN EXPRESSIONS. NOT IN OTHER CASES LIKE STATEMENTS
// expressions - its anything that produces a value (it can be undefined too). even function call which returns something is an expression
// statements - these are key words for control, these doesnot return value. eg: break, continue, return, if, for, while etc..
// here console.log() is some function and it evaluates to a value i.e. it returns undefined. so it is an expression
// clg("hi"), break; -  this statement gives error because break is not an expression, its a statement

*/

/* 
    Lec 49 : If else and nesting 

const d = new Date(10, 30, 2022, 6, 0, 0);
const hour = d.getHours();
console.log(hour);

if(hour < 12) {
    console.log('Good morning');
} else if (hour < 18){
    console.log('Good afternoon');
} else {
    console.log('Good night');
}

//nesting
if(hour < 12) {
    console.log('Good morning');
    if(hour == 6) {
        console.log("wake up");
    }
} else if (hour < 18){
    console.log('Good afternoon');
} else {
    console.log('Good night');
    if (hour >= 22) {
        console.log("zzzzzzzzzz");
    }
}

//multiple conditions in expression
if(hour >= 7 && hour <= 15) {
    console.log("work time");
}

if(hour == 6 || hour == 20) {
    console.log("brush your teeth");
}
*/

/*
    Lec 50 : Switches

const d = new Date(2022, 3, 10, 8, 0, 0);
const month = d.getMonth();
const hour = d.getHours();

switch (month) {
    case 1:
        console.log('It is January');
        break;
    case 2:
        console.log('It is February');
        break;
    case 3:
        console.log("It is March");
        break;
    default:
        console.log('It is not in the first quarter');
}

switch (true) {
    case hour < 12:
        console.log('good morning');
        break;
    case hour < 18:
        console.log('good afternoon');
        break;
    default:
        console.log('good night');
}
*/

/*
    Lec 51: Calculator Challenge


function calculator(num1, num2, op) {
    switch (op) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            return num1 / num2;
        default:
            return "Invalid operator"
    }
}

console.log(calculator(10, 20, '+'));
*/

/*
    Lec 52: Truthy and Falsy

const email = 'test@test.com'

if(email)
    console.log('you passed an email');
//above if executes because boolean of any string that is not empty is true

//Falsy Values: whose boolean is equal to false
// false
// 0
// "" or '' (empty string)
// null
// undefined
// NaN
let x = null;
if (x)
    console.log("this is truthy");
else
    console.log("this is falsy");

//Truthy values: whose boolean is equal to true
// true
// '0' (0 in a string, so not empty string)
// ' ' (space in string, so not empty)
// 'false' (this is also a string because of quotes)
// [] (empty array)
// {} (empty object)
// function () {} (empty function)

x = [];
if (x)
    console.log("this is truthy");
else
    console.log("this is falsy");

// Truthy and Falsy caveats

const children = 0;

if(children !== undefined)
    console.log(`you have ${children} children`);
else
    console.log("please enter no. of children");

//here in this case, if we enter 0, it goes into else, but it should be in if as 0 children is also a value.
//so instead of if(children) we can write if(children !== undefined) or !isNaN(children)

//checking for empty arrays
//eg: if 0 posts, you have to say no posts to show
//const posts = ['post 1', 'post 2']
const posts = []
//so instead of just posts, we can write posts.length in if
if(posts.length > 0)
    console.log('List Posts');
else
    console.log('No posts to list');

//checking for empty objects
const user = {
};
if(Object.keys(user).length > 0)
    console.log('list user');
else
    console.log('no user');

// Loose equality (==)
console.log(false == 0); //it shows true
console.log('' == 0); //it shows true
console.log(null == undefined); //it shows true

//so use strict equality for type checking too
console.log(false === 0); //it shows false
console.log('' === 0); //it shows false
console.log(null === undefined); //it shows false

*/

/*
    Lec 53: Logical Operators

//Logical AND: "&&" - all the conditions have to be true
console.log(10>20 && 15>10); // false
console.log(20>10 && 15>10); // true

// Logical OR: "||" - atleast one the conditions must be true
console.log(10<20 && 15>10); // true
console.log(20<10 && 15<10); // false

// && - will return first falsy value or the last value
let a;

a = 10 && 20; // gives 20
a = 10 && 20 && 30; // gives 30
a = 10 && '' && 0 && 20; // gives 0
console.log(a);

//use case: whenever we are fetching data and showing first record, if there is no data fetched we should not show undefined
posts = []
console.log(posts[0]); // prints undefined is there is no data
posts.length > 0 && console.log(posts[0]); //prnts nothing - this is correct behaviour

// || - will return first truthy value or the last value
let b;

b = 10 || 20; // gives 10
b = 0 || '' || 20 || 10; // gives 20
b = 0 || null || undefined // gives undefined as all are falsy
console.log(b);

// ?? - Returns the right side operand when the left is null or undefined
let c;

c = 10 ?? 20; // gives 10
c = null ?? 20; // gives 30
c = 0 ?? 30; // gvives 0
console.log(c); 

*/

/* 
    Lec 54: Logical Assignment Operators

// ||= : assigns the right side value only if the left is a falsy value
let a = false;
// if(!a)
//     a = 10;
//a = a || 10; // above if can be written like this
a ||= 10; // above statement can also be written as this
console.log(a);

// &&= : assigns the right side value only if the left is a truthy value
let b = 10;
// if(b)
//     b = 20;
//b = b && 20; //above if can be written like this
b &&= 20;
console.log(b);

// ??= : assigns the right side value only if the left is null or undefined
let c = null

// if(c === null || c === undefined)
//     c = 20;
//c = c ?? 20; //above if can be written like this
c ??= 20;
console.log(c);
*/

/* 
    Lec 55: Ternary operator
*/

const age = 18;

if(age >= 18)
    console.log("you can vote");
else
    console.log("you cannot vote");

//using ternary operator
// ?: - condition ? expr if condition true : expr execute if condition false
age >= 18 ? console.log("you can vote") : console.log("you cannot vote");

// assigning a conditional value to a variable
const canVote = age >= 18 ? true: false;
console.log(canVote); // prints true if age >= 18

//Multiple statements

const auth = false;
// let redirect;

// if (auth) {
//     alert("welcome to the dashboard")
//     redirect = "/dashboard"
// } else {
//     alert("Access denied")
//     redirect = '/login'
// }

const redirect = auth ? (alert("welcome to the dashboard"), '/dashboard') : (alert("access denied"), "/login")
console.log(redirect);
