/*ARRAY BASICS

//array literal
const arr = [10, 20, 30, 40, 50]
console.log(arr, typeof arr); //[10, 20, 30, 40, 50] 'object'

//through constructor
const fruits = new Array("apple", "banana", "pear")
console.log(fruits);

//we can also use mixed data types
const mixed = ["aravind", 51, null, true]
console.log(mixed);

//length property
console.log(arr.length); // 5

//we can also set length to number, to make array resize
// arr.length = 3
// console.log(arr); //[10, 20, 30]

//add element
arr[arr.length + 1] = 30
console.log(arr); //[10, 20, 30, 40, 50, empty, 30]
*/

/*
ARRAY METHODS
const arr = [34, 55, 95, 20, 15]

//add at end - push, delete at end - pop
arr.push(200) // [34, 55, 95, 20, 15, 200]
arr.pop() // [34, 55, 95, 20, 12]

//add at front - unshift, delete at front - shift
arr.unshift(99) // [99, 34, 55, 95, 20, 15]
arr.shift() // [34, 55, 95, 20, 12]

//reverse array
// arr.reverse() //[15, 20, 95, 55, 34]
// console.log(arr);

let x;

x = arr.includes(20) //true if present, else false
x = arr.indexOf(15) // index if present, -1 if not present

// x = arr.slice(1) 
//x = arr
// y = arr.splice(1, 4) //splice will remove the part from original array
//console.log(x, y);
//  slice params - array.slice(st index, end index)
//     splice params - array.splice(stindex, no.of elements to remove, ele1, ele2, ele3, ..)
//     the ele1, ele2, ele3 are the elements added at that particular index
// 

//we can also chain methods
x = arr.splice(1, 4).reverse().toString().charAt(0)
console.log(x);
*/

/* Nesting, Concat and Spread 

let x;
const fruits = ['apple', 'pear', 'orange']
const berries = ['strawberry', 'blueberry', 'raspberry']

//nesting - array inside andther array
//fruits.push(berries) //berries array pushed as an element in fruits array (nested)
//console.log(fruits)
//console.log(fruits[3][1]) //blueberry

//concat - taking items from one array and adding them into another array as elements
x = fruits.concat(berries)
console.log(x);

//spread operator (...)
x = [...fruits, ...berries]
console.log(x);

//flatten arrays
const arr = [1, 2, [3, 4], 5, 6, [7, [8, 9], 10]]
console.log(arr);
x = arr.flat() //flats the array by one level
console.log(x);

//static methods on array object
console.log(Array.isArray(x));
x = Array.from('12345')
console.log(x); // creates array [1,2,3,4,5]

const a=1, b=2, c=3
x = Array.of(a,b,c)
console.log(x); //created array of [a,b,c]
*/

/* Array Challenges


//challenge 1 - input [1,2,3,4,5]....modify it as [6,5,4,3,2,1,0]
const arr = [1,2,3,4,5]
arr.unshift(0)
arr.push(6)
arr.reverse()
console.log(arr);

//challenge 2 - get rid of extra 5
const arr1 = [1,2,3,4,5]
const arr2 = [5,6,7,8,9,10]
let arr3 = [...arr1, ...arr2]
let x = arr3.splice(arr3.indexOf(5), 1)
console.log(arr3);
*/

/*OBJECT LITERALS

//A commmon data structure that holds key/value pairs
const person = {
    name: 'Aru puli',
    age: 30,
    isAdmin: true,
    address: {
        street: 'h14',
        city: 'mumbai',
        state: 'maharastra'
    },
    hobbies: ['cricket', 'cards', 'music'],
};

let x = person.name //returns name
x = person['age'] // returns age
console.log(x); 

//add, delete, updating properties
person.name = 'Aru Tiger'
x = person
console.log(x.name);

//delete property from object
delete person.isAdmin
console.log(x);
person.hasChildren = true
console.log(x);

//assigning function as property
person.greet = function () {
    console.log(`Hello, my name is ${this.name}`);
};
person.greet()
*/

/*
OBJECT SPREAD OPERATOR

let x;

// const todo = {} // one way of creating an object
//we can also use object constructor
const todo = new Object()

todo.id = 1
todo['name'] = 'buy milk'
todo.completed = false

x = todo
console.log(x);

//nested object
const person = {
    address: {
        coords: {
            lat: 42.8712,
            long: 81.1216
        }
    }
}

const obj1 = {a: 1, b: 2}
const obj2 = {c: 3, d: 4}

// const obj3 = {obj1, obj2} //nsted objects -  objects inside objects
// x = obj3
// console.log(x);

//to get both objects properties into single as new object, we can use spread operator
const obj3 = {...obj1, ...obj2}
x = obj3
console.log(obj3); //{a:1, b:2, c:3, d:4}

x = Object.keys(obj3) //returns keys as array
console.log(x); //displays keys of object

//number of properties in object
x = Object.keys(obj3).length
console.log(x);

//et values in object
x = Object.values(obj3) //returns values as array
console.log(x);

//get key value pairs as array of arrays
x = Object.entries(obj3)
console.log(x)

//check whether prperty is in object or not
x = obj3.hasOwnProperty('a')
console.log(x);
*/

/*
DESTRUCTURING AND NAMING

//destructuring
//tp extract values or properties of object into normal variables
const todo = {
    id: 1,
    title: "take out trash",
    name: {
        first: "Aru",
        last: "Tiger"
    }
}

//naive way to get id, name from object
// let x = todo.id, y = todo.title
// console.log(x, y);

//better way
let {id, title} = todo
console.log(id, title);
//in this case variable names should match with property names
//if we want to use other names we can do like
let {id:x, title:y} = todo
console.log(x, y);

//destructuring nested objects
let {name} = todo
console.log(name); //returns name object in todo object

let {name: {first:fname, last}} = todo //destructuring inner object also
console.log(fname, last);

//destructuring arrays
const arr = [10, 20, 30, 40, 50]
// const [ele1, ele2] = arr
// console.log(ele1, ele2); //10, 20

//if we want the remaining elements into other variable as array, we can use rest operator
//rest operator is same as spread operator, but called as rest in this context of usage
const [ele1, ele2, ...ele3] = arr
console.log(ele1, ele2, ele3); //  10 20 [30 40 50]

*/

/*
JSON Intro
//JSON - Java Script Object Notation
//THe notation is same as javascript object literal notation, BUT
//we need to have double quotes for keys in json
//and for values, if its a string, then we need to have double quotes for them too

//we can convert javascript objects to json and viceversa
const post = {
    id: 1,
    title: 'Post One',
    body: 'This is the body'
}

//covert to json string
const str = JSON.stringify(post)
console.log(str); //usecase: this type of json strings can be sent via APIs

//pare JSON
const obj = JSON.parse(str)
console.log(obj); //we can get back our javascript object

//we can also stringify array of objects
const posts = [
    {
        id: 1,
        title: 'Post One',
        body: 'This is the body'
    }, 
    {
        id: 2,
        title: 'Post Two',
        body: 'This is the body'
    }
]

const str2 = JSON.stringify(posts)
console.log(str2);

//we cannot use dot operator to get property values on json strings
//to access properties , we need to first parse that json string back into object
*/

/*Object Challenge
//step 1
library = [
    {
        title: 'book1',
        author: 'author1',
        status: {
            own: true, reading: false, read: false
        }
    },
    {
        title: 'book2',
        author: 'author2',
        status: {
            own: true, reading: false, read: false
        }
    },
    {
        title: 'book3',
        author: 'author3',
        status: {
            own: true, reading: false, read: false
        }
    }
]

//step 2
library[0].status.read = true
library[1].status.read = true
library[2].status.read = true
console.log(library);

//step 3
let {title: firstBook} = library[0]
console.log(firstBook);

//step 4
const libstring = JSON.stringify(library)
console.log(libstring);
*/

