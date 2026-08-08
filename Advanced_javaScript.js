// ====================================================================================================================================
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//                               Section  13 :-      ADVANCED JAVASCRIPT  

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ==================================================================================================================================

// What we will see :-

// 1. Event Propagation {Event Bubbling and Event capturing}
// 2. Higher Order Function
// 3. Callback Function
// 4. Function currying {after Asyunc js Section}
// 5. CallBack hell
// 6. Ajax call using XMLHTTPrequest
// 7. JSON
// 8. Fetch API
// 9. Promises
// 10. Async-Await
// 11. Error Handling in JS

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ==================================================================================================================================


//                                1. EVENT  PROPAGATION :----
// ==================================================================================================================================

// 1. Event Propagation :-   it Determines in which order the elements receive the event.


//  it is a way in HTML, DOM, API, when an Event Occurs in an element inside another element and both elements have registered a handle for that event

// ==> Event Bubbling  :- in this way event occurs in bottom to top means event is 1st handled by the innermost element and then propagated to Outer Elements.

// ==> Event capturing :-  it is a way in HTML, DOM, API, when an Event Occurs in an element inside another element and both elements have registered 
//  a handle for that event. in this way event occurs in top to Bottom . first parent event ic call then  child.
//  for practicles you can see Event Propagation.html

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ===========================================================================================================================================================

//                               2. Higher Order Function  AND   3.  CallBack Function :---
// ==========================================================================================================================================================
// 2.  Higher Order Function  :-    Function which takes another Function as an argument is called  Higher Order Function.
// 3.  CallBack Functions :-   Functions that can pass as an argument to another function is called callBack Function..

const add = (a , b) => {
    return a+b;
}
const sub = (a ,b)  => {
    return a-b;
}

const answer = (num1, num2, operator) => {
    return operator(num1, num2);
}

console.log(answer(5, 2, sub));              //  here answer function is Higher Order Function while sub or add are call back Functions..


// -----------------------------------------    INTERVIEW  QUESTION -----------------------------------------------------------------------------------

//  Q.  Difference Between Higher Order Function And Call Back Function ?
//  ____________________________________________________________________________________________________________________________________________________

//   FIRST WATCH SECTION 14 or asynchronus javascript and then visit next topics :-
// ```````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````
// ````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````


// -----------------------------------------    INTERVIEW  QUESTION -----------------------------------------------------------------------------------

//  Q.  Output of sum(5)(3)(8) ?
//  ____________________________________________________________________________________________________________________________________________________

// ===========================================================================================================================================================

//                                           4. Function currying  :---     most important---
// ==========================================================================================================================================================

//  Currying is a technique of evaluating function with multiple arguments, into sequence of function with single argument..

//  Find  Output of sum(5)(3)(8) ?

function sum(num1) {
    // console.log(num1);
    return function(num2) {
        // console.log(num1,num2);
        return function(num3){
            // console.log(num1,num2,num3);            // output 5 3 8
            console.log(num1 + num2 + num3);           //  output 16
        }
    }
}
//   Same function can be written  in another  form :-   fat arrow form...

const sum2 = (num1) => (num2) => (num3) => console.log(num1 + num2 + num3);     //  output 16

sum(5)(3)(8);
sum2(5)(3)(8);


// ===========================================================================================================================================================

//                                          5. Call Back hell :-
// ==========================================================================================================================================================

// 



// ====================================================================================================================================
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//                               Section  14 :-      Asynchronus JAVASCRIPT  Programming :--

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ==================================================================================================================================

//     What we will see -------------

// 1.  Hoisting in javaScript
// 2. Scope Chain
// 3. Lexical Scoping in javaScript
// 4. Closures in javaScript
// 5. What is Asynchronus JavaScript ?
// 6. What is Event Loop ?
// 7. This Keyword
// 8. Use Strict Mode

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ==================================================================================================================================

//                               1.  Hoisting in javaScript :---
// ==================================================================================================================================

// Hoisting in a javaScript is a mechanisms where variables and Functions Declarations are moved to the top of their Scope before the code Execute.
//  we have a creation phase and Execution phase .

console.log(Name);     //  output :- Undefined.   it is becuse var Name is comes on top like:- var Name; Console.log(Name);
var Name;              // if you use let or const then hoisting is avoided and it  returns error...
Name= "Rudra";
console.log(Name);    //  output :-  Rudra..


// ==================================================================================================================================

//                              2. Scope Chain &   3.  Lexical Scoping  :---
// ==================================================================================================================================

// 2.  Scope Chain :-  it is used to ressolve the value of variable names in JS. it is lexically defined means we can get values of variables 
//  by seeing them.

const pi = 3.14;
//  here we can say that value of pi is 3.14 this is known as lexically Defined.

// 3. Lexical Scoping :-  here inner Functions can get Access to their Parent Functions but vice-versa is not true.

let a = "Hellow Guys ";
 const First = () => {
    let b = " How are You ";

    const second = () => {
        let C = " Hii, i am Fine. ";
        console.log(a+b+C);
    }
    second();    // Output:- Hellow Guys  How are You  Hii, i am Fine.   {here inner function get access to outer Function }
    // console.log(a + b + C);        //   Note in this case we cant use C because it is in inner function.
 }
 First();      // Output :-  , Because outer Function not get access to inner function.   and this is called Lexical Scoping. 

 // ==================================================================================================================================

//                                         4.  Closures   :---
// ==================================================================================================================================

//  4. Closures :- it is a combination of a function bundled together(enclosed) with references to its surrounding state (lexical environment.)

//  A Closures give you access to an outer Function's Scope from an inner function.in javaScript Closures are created every time when Function is created.

const outerFun = (a) => {
    let b = 10;
    const innerfun = () => {
        let sum = a+b;
        console.log(`the sum of the two number is ${sum}.`);
    }
    innerfun();   // here we can access parameter a in innerfun because all values can store in a closures and we can use from there to here.
}

outerFun(5);

//  one more Example :-  try it on console...
const outerFun2 = (a) => {
    let b= 15;

    const innerfun2 = () => {
        let sum = a+ b;
        console.log(`the sum of the two number is ${sum}.`);
    }
    return innerfun2;
}

let checkClosures = outerFun2(5);         // output  :-  [Function: innerfun2]
console.dir(checkClosures);                  // it gets more information about functions but run on console.


// -----------------------------------------    INTERVIEW  QUESTION -----------------------------------------------------------------------------------

//  Q.  Difference Between Synchronous and Asynchronous JavaScript ?
//  ____________________________________________________________________________________________________________________________________________________


 // ==================================================================================================================================

//                                        5.  ASYNCHRONUS  and  SYNCHRONUS javaScript   :---
// ==================================================================================================================================

//  Synchronus JavaScript :- here   next programme will not run until previous work does not finished. it does not matters which programme takes what time.
const fun2 = () => {
    console.log("fun 2 is call");
}

const fun1 = () => {
    console.log("fun 1 is call.");
    fun2();
    console.log("fun1 is call again");
}
fun1();
// output :- fun 1 is call.
// fun 2 is call
// fun1 is call again             -->  here step by step work is done.

//  Asynchronus JavaScript :- here all programs can run together.
const fun4 = () => {
   setTimeout(() => {
    console.log("fun 4 is call");
   },2000);
}

const fun3 = () => {
    console.log("fun 3 is call.");
    fun4();
    console.log("fun 3 is call again");
}
fun3();
//  output :- fun 3 is call.  fun 3 is call again  fun 4 is call    --> this is running order.
//  here setTimeout is a part of Asynchronus javaScript.


 // ==================================================================================================================================

//                                        6. EVENT  LOOP   :---        most important part...
// ==================================================================================================================================

// Event Loop helps to pass timing functions from web API to Message Queue and then execution stack...
//  like in timeout function ...........it stores in web API for pass time then it comes in message queue and with the help of event loop
// comes in execution stack and provide output....
