/* lecture 7 - 10 
    
    multi line comment

//this is a single line of code

console.log(100);

console.log("aravind");

console.log(20, "rupees", true);

const x = 100;
console.log(x)

console.error("warning")

console.table({name:"aravind", email:"ak@gmail.com"})

const styles = 'padding: 10px; background-color: white; color: green';

console.log('%c20', styles);

console.group("simple");
console.log("hi");
console.log("hello");
console.warn("this is warning");
console.groupEnd()

*/

/* 
Lecture 11 - Variables 

let fname = "aravind";
let lanme = "vinjamuri"
//console.log(fname, lanme, age); //error -  because age is not defined
//if you use var instead of let for age, then it is not error, but age becomed undefined and printed as undefined in console.

let age = 23;
console.log(fname, lanme, age);


// naming conventions - only letters, numbers, underscores and dollar signs.
// cannot start with a number


let score = 10;
score =  score + 1 //let can be updated or reassigned
console.log(score)

// const score2 = 200;
// score2 = score2 + 1 //error - assignment to const variable

//const s2; //error - missing initializer in const declaration
let s2; //valid 

const arr = [1,2,3,4];
//arr = [5,6,7,8] // error - assignment to constant variable

//the arr variable cannot be directly assigned but its elements or properties can be modiifed
arr.push(10);
console.log(arr); //valid [1,2,3,4,10]

//similarly wth objects
const person = {name: "aravind"};
console.log(person);

//cannot directly assign something to it
//person = {age: 20}; //error
//but you can modify its prperties, const wont oppose it
person.name = "arukohli"
person.age = 30;
console.log(person);

//we can declar multiple variables at once
let a, b, c;
const d = 10, e = 20;
console.log(a,b,c,d,e) - //undefined, undefined, undefined, 10, 20

*/

/* lecture 12 - Data types

PRIMITIVE TYPES:

string - sequence of characters. Must be in quotes or backticks
number - integers as well as floating-point numbers 9 up to 64-bit precision)
boolean - logical entity /  true or false
null - intentional absence od any object value
undefined - A variable that has not yet been defined/assigned
symbol - Built-in object whose cnstructor returns a unique symbol
bigint - numbers that are greater than the "Number" type can handle

//string
const fname = "Sara"
let output = fname; //Sara 'string'

//number
const age = 30;
output = age; //30 'number'

//number floating point
const temp = 98.7;
output = temp; //98.7 'number'

//boolean
const hasKid = true
output = hasKid //true 'boolean'

//null
const aptNumber = null;
output = aptNumber //null 'object'

//undefined
let score;
output = score; //undefined 'undefined'

//symbol
const id = Symbol('id')
output = id //Symbol(id) 'symbol

//bigint
const n = 10n; //n at end says its bigint
output = n; //10n 'bigint'

console.log(output, typeof output);

REFERENCE TYPES (Objects)
These are non-primitive value and when assigned to a variable, the variable is given a reference to that value
Object literals, arrays and functions are all reference types

Static tying vs Dynamic typing:
Javascript is a dynamically-typed language. This means, we do not explicitly define the types for our variables.
C, C++, Java - statically typed language
Typescript - superset of javascript is also static-typed language.
Static type can make the code more verbose but less prone to errors.


//arrays
const numbers = [1,2,3,4]
let output = numbers // [1,2,3,4] 'object'

//objects
const person = {name:"aravind", };
output = person; // {name:'aravind'} 'object'

//functions
function sayHello() {
    console.log("hello");
}
output = sayHello;

console.log(output, typeof output) // function definition and 'function' (function is also an object)
*/

/* Lecture 13 - Primitive vs Reference Types

// Primtiive values are stored on the stack
const name = 'aravind';
const age = 30;
console.log(name, age); // aravind 30

let newname = name;
console.log(name, newname); //aravind aravind

newname = "arukohli" //it wont changes the original name value
console.log(name, newname); // aravind arukohli

//Reference types are stored on the heap
const person = {name:'aravind', age:30} //object is allocated memory in heap and variable is allocated memory in stack. variable stores the reference of the object
console.log(person.name) //aravind

let newperson = person; //both points to same reference in the heap
console.log(newperson.name)

newperson.name = "arualia"
console.log(person.name, newperson.name) //'arualia' 'arualia'
//since both refer to same object, changes made will reflect in all variables
*/

/* Lecture 14 - Type conversion

Explicitly converting datatype of a variable to other
let amount = '100' // 100 string

//different ways to convert string to number
//way 1: amount = parseInt(amount) // 100 number
//way 2: amount = -amount //just add + or - sign before the string variable
//amount = Number(amount); //using Number constructor
console.log(amount, typeof amount) 

//number to string
amount = 100 // 100 number
amount = String(amount) // using string constructor
amount = amount.toString();
//generally amount is primitive datatype and doesnt have functions or properties.
//but we can still use because, javascript creates a temporary wrapper for the primitive type so that we can use methods and properties
console.log(amount, typeof amount) //100 string

//string to decimal
amount = '99.5'
//amount = parseFloat(amount) // 99.5 number
//amount = parseInt(amount) // 99 number
amount = Number(amount)
console.log(amount, typeof amount) //99.5 number

//number to boolean
//0 is false, every else number either +ve or -ve is true
amount = -19;
amount = Boolean(amount); 
console.log(amount, typeof amount) // true boolean 

//non-digit strings to number
amount = "hello"
amount = Number(amount)
console.log(amount, typeof amount) // Nan 'number'
//the output is NaN, which is a number type, A Special number that represents not a number
*/


/* Lecture 15 - Operators

//double equals - checks only the value, not the type of the value/variable
let x = 2 == 2 //  true

x = 2 == '2' // still true, becuase == ignores the type and checks only the value

//triple equals - checks both the type and value
x = 2 === 2; // true
x = 2 === '2' // false


//similarly != and !==
x = 2 != '2' //false, since it sees both are equal irrespective of type
x = 2 !== '2' // true, since it considers type too
console.log(x)
*/

/* Lecture 16 - Type coercion 
//similar to implicit type conversion

let x;

x = 5 + '5'; // 55 string, because of one string, the other is implicitly converted into string and + is doing concatenation
console.log(x, typeof x); 

x = 5 + Number('5')
console.log(x, typeof x);  //  10 number

x = 5 * '5' //since * doesnt make sense with strings, the string is coerced to number and multiplication is performed.
console.log(x, typeof x);  // 25 number
//if it is some non-digit string, then result is NaN

x = 5 + null // here null is coerced into 0. 
console.log(x, typeof x); 

console.log(Number(null), Number(true), Number(false))
//true coerces into 1, null and false coerces into 0

x = 5 + true
console.log(x, typeof x);  // 6 number,  since true becomes 1

x = 5 + undefined //any operation with undefined gives NaN
console.log(x, typeof x); // NaN 'number'
*/

/* Lecture 17 - Working with Strings


const name = "Aravind"
const age = 31

x = 'Hello, I am ' + name + ' and I am ' + age + ' years old.'
console.log(x);

//template literals - use js experssions in curly braces and enclose string with backticks
x = `Hello, I am ${name} and I am ${age} years old.`
console.log(x);

//string properties and methods
//strings are primitive datatypes, but still we can use methods and properties
//since javascript provides a wrapper
//eg: x = aravind which is type string but, x = new String("aravind") is type object
const s = "Hello World"
x = s.length; //get length 
x = s[0]  //access value by index
x = s.__proto__ //shows prototype of string, which shows all possible methods and properties of string
x = s.toLowerCase(); // hello world
x = s.toUpperCase(); // HELLO WORLD
x = s.charAt(0); //get char at index
x = s.indexOf('l') //get first index of that character
x = s.lastIndexOf('l') //get last index of that character
x = s.substring(0, 4) // [start, end)
x = s.substring(7) //from that index till end

//slice is also function similar to substring, but in slice, we can use negative numbers
x = s.slice(-11) //from -11 to end (-11 from end is similar to 0 index from start)

x = "          Hello World     "  
x = x.trim() // trims spaces in front and back


x = s.replace('World', 'Aravind') //finds first argument in string and replace it with second argument
console.log(x)

x = s.includes("Hello") //true if substring is in string, else false
console.log(x)

x = s.split(""); //splits string into array based on separator
console.log(x)
*/

/*Lecture 19 - Activity - capitalize a string
str = "developer"
newstr = str.charAt(0).toUpperCase() + str.slice(1)
console.log(newstr);
*/

/* Lecture 20 - Working with numbers 
let x;
const num = new Number(5.4567);

//tostring
x = num.toString();

//tofixed - fixing decimal places after rounding till that place
x = num.toFixed(2)  //5.46
console.log(x, typeof x);

//toPrecision - complete number in precision with mentioned digits
x = num.toPrecision(1) // 5
x = num.toPrecision(2) // 5.5
console.log(x, typeof x);

//toExponential
x = num.toExponential(2); //5.46e+0
console.log(x, typeof x);

//largest possible number
x = Number.MAX_VALUE
console.log(x, typeof x);

x = Number.MAX_SAFE_INTEGER
console.log(x, typeof x);

*/

/* Lecture 21 - Math Object 
let x;

x = Math.sqrt(9.5); //3.082207001484488 'number'
x = Math.abs(-9.6); //9.6 number
x = Math.round(4.2); // 4 number
x = Math.ceil(4.2); // 5 number
x = Math.floor(4.7); //4 number
x = Math.pow(3, 2); // 9 number
x = Math.min(4, 5, 7); // 4 number...min of given numbers
x = Math.random() //gives random decimal between 0 and 1

x = Math.floor(Math.random() * 100 + 1) //generating random number in 1 to 100
console.log(x, typeof x);
*/


/* Lecture 22 - Activity - Number challenge 
//create random number from 1 to 100 and 1 to 50
let x = Math.floor(Math.random()*100 + 1);
let y = Math.floor(Math.random()*50 + 1);
let sum = x + y;
let diff = x  - y;
let product = x * y;
let quotient = x / y;
let remainder = x % y;

console.log(`${x} + ${y} = ${sum}`);
console.log(`${x} - ${y} = ${diff}`);
console.log(`${x} * ${y} = ${product}`);
console.log(`${x} / ${y} = ${quotient}`);
console.log(`${x} % ${y} = ${remainder}`);
*/

/* Lecture 23 - Date Object
let d;

d = new Date();
console.log(d, typeof d); //Tue Dec 16 2025 11:20:10 GMT+0530 (India Standard Time) 'object'
d  = d.toString()
console.log(d, typeof d); //Tue Dec 16 2025 11:20:10 GMT+0530 (India Standard Time) string

//own date object
d = new Date(2021, 6, 10)
console.log(d); // Sat Jul 10 2021....
//month is 0 based indexing, so 6 refers to July, 0 refers to January

//date-time object
d = new Date(2021, 6, 10, 12, 30, 0)
console.log(d); // Sat Jul 10 2021 12:30:00

//we can create with yyyy-mm-dd string, here 01 is january
d = new Date('2021-07-10')
console.log(d); // Sat Jul 10 2021 05:30:00 GMT+0530 (India Standard Time)

//add time in string
d = new Date('2021-07-10T10:30:36')
console.log(d); // Sat Jul 10 2021 10:30:36

//this is also valid "mm/dd/yyyy hh:mm:ss"
d = new Date('07/10/2021 09:54:43')
console.log(d); // Sat Jul 10 2021 09:54:43 GMT+0530 (India Standard Time)

//if you are using hyphen and keeping year first, then date may be one off due to improper setting of time zones
//if in hyphen syntax, if you keep month first, then there is no problem
d = new Date('2002-07-10')
console.log(d);

//unix timestamp - no.of silli seconds elapsed since Jan 1, 1970
d = Date.now();
console.log(d, typeof d); // 1765864792848 'number'

//timestamp of specific date - we can use getTime or valueOf
d = new Date('07-10-2022');
d = d.getTime()
console.log(d, typeof d); // 1657391400000 'number'

//create date from timestamp
d = new Date(1657391400000);
console.log(d); //Sun Jul 10 2022 00:00:00 GMT+0530 (India Standard Time)
*/

/* Lecture 24 - Date Object methods 
let d = new Date(); //Tue Dec 16 2025 11:45:05 GMT+0530 (India Standard Time)

x = d.getFullYear() //2025
x = d.getMonth() //11 - shows decemnber
x = d.getDate() //16
x = d.getDay(); //2 - tuesday (sun to sat -  0 to 6)
x = d.getHours(); //11
x = d.getMinutes() // 45
x = d.getSeconds() //05
console.log(x);

//formatting based on locations
x = Intl.DateTimeFormat('en-US').format(d) // 12/16/2025
x = Intl.DateTimeFormat('en-GB').format(d) // 16/12/2025
x = Intl.DateTimeFormat('en-IN').format(d) // 16/12/2025
console.log(x);

x = d.toLocaleString('default', {month: 'short'}) // Dec, if long then December
console.log(x);
*/
