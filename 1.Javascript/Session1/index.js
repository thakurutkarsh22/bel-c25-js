// variables  - which stores values for us 
/**
 * 1. let  
 * 2. var
 * 
 */

/*
// let name = "John"; // string

// Declaration : 
let name;

// Assignement: 
name = "John";

console.log(name);


// let age = 20; 

// declaration 
let age;

// assignement:
age = 20;

console.log(age);


let nameOfunicorn = "Sparkle";
console.log(nameOfunicorn);

nameOfunicorn = "Rainbow";
console.log(nameOfunicorn);


nameOfunicorn = "xyz"
console.log(nameOfunicorn);

*/


// Constants : 
/**
 * 1. const 
 */

const greeting = "Hello";
console.log(greeting, "greeting");

// Assignment to contant variable is not allowed
// greeting = "Hi";
// console.log(greeting, "greeting");

// --------------- DATA TYPES IN JS --------------
/**
 * 
 * 1. primitive 
 * 2. non- primitive
 * 
 * 
 * 
 * PRIMITIVE DATA TYPE  (Stack )
 * 1. number
 * 2. string
 * 3. boolean
 * 4. null
 * 5. undefined
 * 
 * 
 * NON PRIMITIVE DATA TYPE  (Heap )
 * 1. object
 * 2. array
 * 3. function
 */


// ----------------- STORAGE TYPES IN GENERAL FOR PROGRAM -------------
/**
 * 1. stack 
 * 2. heap
 */




// ------------------- STRING ----------------------

const name = "John";
const lastName = "Doe";

const age = 20; 
const shouldBeAlive = true;



// -------------------- Undefined ----------------------
/**
 * js give a default value to every variable 
 * 
 * it determines the absense of value
 */

let myname;
console.log(myname, "myname");


// -------------------- Null ----------------------
/**
 * value is not there but it was initialized
 */


let myAge =20;
console.log(myAge, "myAge");


myAge = null;
console.log(myAge, "myAge");



// ----------------------- OBJECT -----------------

const person = {
    name: "John",
    age: 20,
    shouldBeAlive: true
}

console.log(person, "person");

// ----------------------- ARRAY -----------------

const fruits = ["apple", "banana", "cherry"]; // string array
console.log(fruits, "fruits");

// BAD - as a program 
const weirdArray = [1,2,"hello", null, undefined, true, false, [1,2,3], {name: "John", age: 20}];
console.log(weirdArray, "weirdArray");







var a = 10;
console.log(a, "a");

var car = {
    name: "BMW",
    color: "red",
    year: 2020
}

console.log(car, "car");
