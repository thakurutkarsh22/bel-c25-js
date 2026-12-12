// ------------------- Functions -------------------

/*
function sayHello(name) {
    console.log("Hello", name);

    // return undefined
}

const result = sayHello("John");
console.log(result);


// arrow function 

const sayHello2 = (name) => {
    console.log("Hello", name);
    return 1;
}

const result2 = sayHello2("John");
console.log(result2, 'result2');

*/

// ------------------- type of -------------------

/*
let name1 = "John";
console.log(typeof name1, "type of name");

let age = 30;
console.log(typeof age, "type of age");

let isStudent = true;
console.log(typeof isStudent, "type of isStudent");

let fruits = ["apple", "banana", "cherry"];
console.log(typeof fruits, "type of fruits");

let person = {
    name: "John",
    age: 30,
}
console.log(typeof person, "type of person");

let xyz = null;
console.log(typeof xyz, "type of xyz"); // js bug js will return object

let undef = undefined;
console.log(typeof undef, "type of undefined");

*/


// ------------------------ Parsing and Execution phase of Javascript -------------------
/**
 * travelling in js happens in 2 phases
 * 1. parsing phase - read the code, allocate the memory (variables DECLARATION and functions DECLARATION) 
 * 2. execution phase - assignement and execution of the code line by line.
 * 
 */


// Example 1:

/*
var a = 10;
console.log(a, "a");

a = 13;

console.log(a, "a");
*/

/**
 * output 
 * 10
 * 13
 */


// Example 2:

/*
console.log(a, "a");
var a = 10;

console.log(a, "a");

a = 13
console.log(a, "a");

*/

/**
 * undefined 
 * 10
 * 13
 * 
 */


// Example 3:

/*
var age1 = 20;
var person1 = {
    name: "John",
    age: 30,
    isStudent: true,
    city: "New York",
}


console.log(age1, "age1");
console.log(person1, "person1");
*/

/**
 * output 
 * 20 
 * { name: 'John', age: 30, isStudent: true, city: 'New York' }
 * 
 */


// Example 4:

/*
var a;
console.log(a, "a");

// FUNCtion declaration 
function sum (a, b) {
    const result = a + b;
    return result;
}

var answer = sum(10, 20);
console.log(answer, "answer");
*/

/**
 * output: 
 * undefined
 * 30
 */



// TODO : utkarsh: visual for the execution context.




// ----------------- Function are First class citizens / HIGHER ORDER FUNCTIONS-------------------
/**
 * 1. function can be assigned to a variable.
 * 2. a function can be passed as an argument to another function.
    3. a function can return a function.
 * 
 */


// Example 1:

/*

function foo() {
    return 1;
}

const result = foo
console.log(result, "name");

const result2 = foo();
console.log(result2, "result2");

const result3 = result();
console.log(result3, "result3");

*/

/**
 * output: 
 * [Function: foo] name
 * 1 result2
 * 1 result3
 */


// Example 2: 

/*
function foo() {

    var a = 10;

    function bar() {
        return "bar is nice";
    }


    return bar;

}

const result = foo(); // 1 , true, [function bar]

console.log(result, "result");

*/

// const result2 = result(); // bar is nice
// console.log(result2, "result2");




// Example 3: 

/*
function sum(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function applyOperation(fun1, fun2) {
    console.log(fun1, "fun1");
    console.log(fun2, "fun2");
}

applyOperation(sum, multiply);

*/

// --------------- call site -------------------

/*
function foo() {
    console.log("foo");
}

const result = foo; // this is not a call site. 

const result2 = foo(); // thi is a call site.

*/
//  ------------------- context / this keyword -------------------

// 1. default binding 

/*
function foo() {
    // context -> this 
    console.log("foo");
    console.log(this, "this");
}

foo();

*/

// is this a call site ? YES 
// is there an extra info we are giving before or after the function call ? NO

// DEFAULT CONTEXT = this - window/ global 



// 2. implicit binding 

const person = {
    name: "John",
    age: 30,
    sayHello: function() {
        // context -> this -> person object {}
        // console.log(this, "value of context");
        // console.log("hello", this.name);

    }
}

console.log(person.name, "person name");
console.log(person.age, "person age");


person.sayHello();

// is this a call site ? YES 
// is there an extra info we are giving before or after the function call ? YES








// 3. explicit binding 

// 4. new keyword binding 

