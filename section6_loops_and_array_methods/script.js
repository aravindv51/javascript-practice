/*
    Lec 57: For loop

// syntax: for ([initial expr]; [condition expr]; [inc/dec expr]) { ...block of code }
for(let i=0; i<10; i++) {
    if(i === 7)
        console.log('thala for a reason');
    console.log('number ' + i);
}

//we cannot have looping variable as const variable since it usually changes every iteration

// nested loops
for(let i=1; i<10; i++) {
    console.log('number ' + i);
    for(let j=1; j<=10; j++) {
        console.log(`${i} * ${j} = ${i*j}`);
    }
}

// loop through an array
const names = ["n1", "n2", "n3", "n4"]
for (let i=0; i<names.length; i++) {
    console.log(names[i]);
}
*/

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------

/*
    Lec 58: Break and Continue

// break - when this statement is executed, it breaks out the loop in which it is present
for(let i=0; i<20; i++) {
    if(i == 15) {
        console.log("breaking here");
        break;
    }
    console.log(i);
}

// continue - when this statement is executed, it breaks the current iteration and moves immediately to next iteration
for(let i=0; i<20; i++) {
    if(i % 5 == 0) {
        console.log("skipping multiples of 5");
        continue
    }
    console.log(i);
}
*/

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------

/*
    Lec 59: While and do-while loops

// let i=0;
// while(i <= 20) {
//     console.log('number ' + i);
//     i++;
// }

// we can also do nested for loops
// let i=1;
// while(i <= 5) {
//     console.log('number ' + i);
//     let j = 1;
//     while(j <= 5) {
//         console.log(`${i} * ${j} = ${i*j}`);
//         j++;
//     }
//     i++;
// }

// do-while: the loops get executed atleast once, before the condition here is checked after the block
let i = 21;
do {
    console.log(i);
    i++;
} while (i<=20);

*/

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------

/*
    Lec 60: Fizz Buzz challenge

// print numbers from 1 to 100, if the number is
// multiple of 3 - fizz, of 5 - buzz, of both 3 and 5 - fizzbuzz, else - print the number
for(let i=1; i<=100; i++) {
    if(i%3 == 0 && i%5 == 0)
        console.log("FizzBuzz");
    else if(i%3==0)
        console.log("Fizz");
    else if(i%5 == 0)
        console.log("Buzz");
    else
        console.log(i);
}
*/

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------

/*
    Lec 61: "for of" Loop

// for of loop - is a better way to loop through iterable objects like arrays, strings, maps, sets etc.
// this loop is not used for object literals

//loop over arrays
const items = ['fruit', 'bottle', 'book', 'comb']
// how const worked here
for(const item of items)
    console.log(item);

// loop over strings
const str = "Aravind";

for(const letter of str)
    console.log(letter);

//loop over Maps
const map = new Map();
map.set('name', 'aravind');
map.set('age', 23)

for(const [key, value] of map)
    console.log(key + " : " + value);
*/

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------

/*
    Lec 61: For in Loop

// for in loop - generally used to loop through objects properties and values. It gives keys and we can get values from that
const colorObj = {
    color1: 'red',
    color2: 'green', 
    color3: 'black',
    color4: 'orange'
};

for(const key in colorObj)
    console.log(key, colorObj[key]);

// we can also use this with arrays - but it gives keys, which is indices here
const colorArr = ['red', 'blue', 'green', 'yellow']
for(const color in colorArr)
    console.log(color, colorArr[color]);
*/

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------

/*
    Lec 63 - Array forEach

const socials = ['twitter', 'linkedin', 'facebook', 'instagram']

//we pass a callback function, an anonymous function, that runs everytime for each element in array
// socials.forEach(function (item) {
//     console.log(item);
// })

socials.forEach((item, index, arr) => {
    console.log(`${index} - ${item}`, arr);
})

// we can also pass named functions
function logSocials(social) {
    console.log(social);
}

socials.forEach(logSocials); //just pass the name of the function, no need of parenthesis

//using on array of objects
const socialObjs = [
    {name: 'twitter', url: 'twitter.com'},
    {name: 'instagram', url: 'instagram.com'},
    {name: 'linkedin', url: 'twitter.com'},
    {name: 'facebook', url: 'facebook.com'},
]

socialObjs.forEach((item) => {
    console.log(item.url);
})

*/

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------

/*
    Lec 64: Array.filter

//takes a function and validates each element through that function and filters out invalid elements and returns array of valid elements

const numbers = [1,2,3,4,5,6,7,8,9,10]
const even = numbers.filter((num) => num%2==0);
console.log(even);

//same with foreach
const evenarr = []
numbers.forEach( (num) => {
    num%2==0 && evenarr.push(num);
})
console.log(evenarr);

// const retail = companies.filter( (company) => {
//     return company.category === 'Retail';
// })
*/

/*
    Lec 65: Array.map

const numbers = [1,2,3,4,5,6,7,8,9,10];
const doubles = numbers.map(num => 'Number ' + num*2);
console.log(doubles);

//same with foreach
const db = []
numbers.forEach(num => db.push(num*2));
console.log(db);

// we can also chain map methods
// eg: square the number and then double it

const sqdb = numbers.map(num => num*num).map(num => num * 2);
console.log(sqdb);

// chaining different methods
const evendb = numbers
    .filter(num => num%2 == 0)
    .map(num => num * 2)
console.log(evendb);
*/

/*
    Lec 66: Array.reduce

const numbers = [1,2,3,4,5,6,7,8,9,10]

//sum array numbers

const res = numbers.reduce( function(accumulator, currVal) {
    return accumulator + currVal;
}, 0);
console.log(res);

//short way
const result = numbers.reduce((acc, num) => acc + num, 0);
console.log(result);

//using a for loop
const sum3 = () => {
    let acc = 0;
    for(const cur of numbers)
        acc += cur;
    return acc;
};

console.log(sum3());
*/

/*
    Lec 67: Array Methods Challenges
*/

//CHALLENGE 1: // extract youngpeople whose age is under 25 having their name and email
const people = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@gmail.com',
    phone: '111-111-1111',
    age: 30,
  },
  {
    firstName: 'Jane',
    lastName: 'Poe',
    email: 'jane@gmail.com',
    phone: '222-222-2222',
    age: 25,
  },
  {
    firstName: 'Bob',
    lastName: 'Foe',
    email: 'bob@gmail.com',
    phone: '333-333-3333',
    age: 45,
  },
  {
    firstName: 'Sara',
    lastName: 'Soe',
    email: 'sara@gmail.com',
    phone: '444-444-4444',
    age: 19,
  },
  {
    firstName: 'Jose',
    lastName: 'Koe',
    email: 'jose@gmail.com',
    phone: '555-555-5555',
    age: 23,
  },
];

// challenge 1 solution
const youngPeople = people.
    filter(person => person.age <= 25).
    map(person => {
        return {
            name: person.firstName + " " + person.lastName,
            email: person.email
        }
    })
console.log(youngPeople);

// CHALLENGE 2: add all the positive numbers in the array
const numbers = [2, -30, 50, 20, -12, -9, 7];

const result = numbers
    .filter(num => num > 0)
    .reduce( (acc, num) => acc + num, 0);

console.log(result);

// CHALLENGE 3: create a new array called capitalized words from the given words array
const words = ['coder', 'porgrammer', 'developer']

const capitalizedWords = words.map((word) => word[0].toUpperCase() + word.slice(1))
console.log(capitalizedWords);


