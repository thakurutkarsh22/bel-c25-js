/**
 *   Event loop algorithm
 * youtube: https://www.youtube.com/watch?v=8aGhZQkoFbQ
 * 
 * 1. check the call stack 
 *      if NOT empty - we dont do anything 
 *      if EMPTY - we check the task queues ( microtask and macrotask)
 * 
 * 2. check the task queues ( microtask and macrotask)
 *      the priority of microtask is higher than macrotask
 * 
 */



// -------------------- Async Programming 2 ----------------------------


// callback function


/*
// GOOGLE CLOUD FUNCTIONS
function sum(a,b, callbackFUnction) {
    const result = a + b;
    callbackFUnction(result)
}


// as user

function printResult(result) {
    console.log(result, "result");
    // send it to my email
}

// help - user 
sum(1,2, printResult)

*/


// swiggy
/*
const orderFood(callback) {
    console.log("orderFood");

    setTimeout(() => {
        callback("Food is ready");
    }, 2000);
}

console.log("orderFood");


// orderFood( function (food, () => {
//     // sending email 
// }) {
//     console.log(food, "food");
// })


console.log("orderFood");

*/


// - -- - - - - - - - - -- - - - - PROMISES  ------------------ 

/**
 * 
 * promise is an object that is a placeholder for a future value (good or bad)
 * 
 * state of promise : 
 * - pending
 * - fulfilled
 * - rejected
 * 
 * 
 * 
 */




// EXAMPLE 1: 

/*
console.log("a");

const url = "https://jsonplaceholder.typicode.com/posts/1";

const response = fetch(url);

console.log(response, "response");

console.log("b"); // other work
*/


/**
 * 
 *  a
    Promise { <pending> } response
    b
 * 
 */

// response -> consume you 


// EXAMPLE 2: 
// way 1  -  then catch finally

/*
console.log("a");

const url = "https://jsonplaceholder.typicode.com/posts/1";

const promiseObj = fetch(url)
    .then(response => response.json())
    .then(data => console.log(data, "data"))
    .catch(error => console.log(error, "error"))
    .finally(() => console.log("finally"));

console.log(promiseObj, "response");
console.log("b");

*/



// EXAMPLE 3: 

/*
console.log("a");

const url = "https://jsonplaceholder.typicode.com/posts/100";

const promiseObj = fetch(url)
    .then(response => {
        console.log(response, "response");
        return response.json();
    })
    .then((data) => {
        throw new Error("error in then level 2");
        // console.log(data, "data");

    }, (error) => {
        console.log(error, "error then");
    })
    .catch(error => {
        console.log(error, "error catch");
    })
    .catch(error => {
        console.log(error, "error catch in then level 1");
    })
    .finally(() => console.log("finally"));

console.log(promiseObj, "response");

console.log("b");
*/


// error or data at level x is going to be handeled by level x+1 or more
/*
const url = "https://jsonplaceholder.typicode.com/posts/100";

const promiseObj = fetch(url)
    .then(response => {
        throw new Error("error in then level 1");
        // return response.json();
    })
    .then((data) => {
        console.log(data, "data in then level 2");
        throw new Error("error in then level 2");
        return data
    })
    .catch(error => {
        console.log(error, "error catch");
        // error hndliing for level 1, level 2
    })
    .then(data => {
        console.log(data, "data in then level 3");
        // complext math
        return data;
    })
    .catch(error => {
        console.log(error, "error catch in then level 3");
        // leve 3
    })
    .finally(() => console.log("finally"));


console.log(promiseObj, "response");
console.log("b");
*/
// ----------- --------------- Async/await ----------------------------

/*
async function fetchData() {
    const url = "https://jsonplaceholder.typicode.com/posts/100";
    try {
        const response = await fetch(url); // 5sec 
        return response.json();
    } catch (error) {
        console.log(error, "error");
        return error;
    }
}
    */


// const result = await fetchData();
// console.log(result, "result");

// console.log("a");
// const result = fetchData();
// console.log(result, "result");
// console.log("b");


/**
 * a
   Promise { <pending> } result -> data
b
 */


// async await is syntatical sugar 
/*
console.log("a");
const result = await fetchData();
console.log(result, "result");
console.log("b");
*/



// this above is converd into this below code
/*
console.log("a");

fetchData()
  .then((result) => {
    console.log(result, "result");
    console.log("b");
  })
  .catch((err) => {
    console.error("Error fetching data:", err);
  });

  */




// ------------------------- Closures -------------------------------


// function +lexical environment = closure


// EXAMPLE 1: 
// var a = 10;

// function foo() {
//     var b = 20;
//     console.log(a+ b);
// }


// foo();

// console.log(a, "a");


// EXAMPLE 2: 

/*
var a = 10;
function foo() {
    var b = 20;
    
    function bar() {
        var c = 30;
        console.log(a+ b+ c);
    }

    console.log(a+b, "abc in foo function" )

    return bar();
}

foo();

console.log(a, "a");
*/




// ----------- BLOCK SCOPE --------------------------


// EXAMPLE 1:
// console.log("a");
// if(true) {
//     let a = 10;
//     console.log(a, "a");
// }

// console.log(a, "a");


// EXAMPLE 2: 

console.log("a");
if(true) {
    let b = 20;
    var a = 10;
    console.log(a, "a");
}

console.log(a, "a");