// ------------------------------ Scopes ------------------------------

// 1. Global Scope
// 2. Function Scope
// 3. Block Scope

/*
console.log(a, "a");
var a = 12;



// TEMPORAL DEAD ZONE 
// due to this we will get ReferenceError: Cannot access 'b' before initialization and not undefined
console.log(b, "b");
let b = 13;

**/


// Global Scope, functional scope, block scope 

// EXAMPLE 1:
// function foo() {
//     var a = 10;
//     var b = 20;
//     var c = 30;
// }
// foo()


// console.log(a, "a");
// console.log(b, "b");


/*
EXAMPLE 2:
function bar() {
   d = 40;
   e = 50;
   f = 60;

   console.log(d, "d");
   console.log(e, "e");
   console.log(f, "f");
}

var d = 70;
var e = 80;
var f = 90;

bar()


console.log(d, "d");
console.log(e, "e");
console.log(f, "f");

*/


// ------------------------------ ASYNC JS ----------------------------------


// EXAMPLE 1:

/*
console.log("hello");

setTimeout(() => {
    console.log("world");
}, 2000);

console.log("done");
*/

// EXAMPLE 2: 
console.log("hello");

setTimeout(() => {
    console.log("world");
}, 1000);

// mimic 3s of synchronous work
const syncStart = Date.now();
while (Date.now() - syncStart < 3000) {}

console.log("done 500000");



/**
 * hello 
 * 
 * done 
 * done 1
 * done 2 
 * 
 * 
 * done 500000
 * 
 * world 
 * 
 * done 500001
 * done 100000000
 * 
 */



// EXAMPLE 3

// console.log("hello");


// // c++ 
// // 1ms 
// setTimeout(() => {
//     console.log("world");
// }, 0);

// console.log("done");


