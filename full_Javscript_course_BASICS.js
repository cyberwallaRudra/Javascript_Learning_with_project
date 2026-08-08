// to create variable

var  myName = 'Pankaj Giri';
var iAmPankaj = true;
console.log(myName);
// here var is key myName is name and Pankaj Giri is value assigned to name.

console.log(typeof(myName));
console.log(typeof(iAmPankaj));
// here typeof keyword is used to show type of value assigned to variables.

// what happens when 
console.log(10 + "20");
console.log(9 - "5");  // it's a bug don't worry about it.
console.log("java" + "Script");
console.log("Pankaj" - "Giri");
console.log(" " + " ");  
console.log(" " + 0);
console.log(true + true);
console.log(true + false);
console.log(false + true);
console.log(false - true);
//  final results are :-
// 1020
// 4
// javaScript
// NaN
// these are empty string
//  0
// 2 these are because true represents 1 and false represents 0. so, 1+1 = 2.
// 1 these are because true represents 1 and false represents 0. so, 1+0 = 1.
// 1 these are because true represents 1 and false represents 0. so, 0+1 = 1.
// -1 these are because true represents 1 and false represents 0. so, 0-1 = -1.

// interview question "null" vs "undefined" :-
 var age = null;
console.log(age);
console.log(typeof(age));
// it shows null is an object but it is not in list of primitive data type...
// it's a 2nd bug in javaScript..

var roll;
console.log(roll);
console.log(typeof(roll));
//undefined
// undefined 


// what is NaN :-
// it is a variable in global Scope and initial value is not-a-number.
// eg; "pankaj" - "Giri"

// check more problems :-
console.log(NaN === NaN);
console.log(Number.NaN === NaN);
console.log(isNaN(NaN));
console.log(isNaN(Number.NaN));
console.log(Number.isNaN(NaN));
// false  explore yourself...
// false
// true
// true
// true


// expression and operators :-

// combination of operand and operators are known as expression.
console.log(20+30);
// here 20 and 30 are operands and "+" is operator...

// types of operators in javascript :- 

// Assignment operators :- it assined a value to it's left operand. 
var x = 5;
var y = 5;
console.log('is x and y both are same' + x == y);  // result false because + concatenate both data..
console.log(x == y);  // result True...

// Arithmetic operators :- it takes numerical values (either literals or variables) as their operands and returns a single Numerical value...
console.log(3+3);
console.log(10%3);

// Increment and Decrement Operator :- ++x, x++, --x, x-- ..

// Comparison operators :- it compares values of operands..  [=, >, <, >=, <=, != etc..]

// Logical Operators :- they returns bolean values..
var a = 20;
var b = -10;

// and (&) :- if all expressions are true then it returns true...

console.log(a>b && b<0);    // returns true.
console.log (a<0 && b<0);   // returns false.

// or (||) :- if at least 1 expression is true then it returns true.

console.log(a>b || b<0);    // returns true.
console.log (a<0 || b<0);   // returns true. 

// not (!)  :- it changes the value of operators to true to false or vice-versa..

console.log(!(a>b && b<0));    // returns false.
console.log (!(a<0 || b<0));   // returns false.

// String Operators :-  it concatenates two strings and results a single Strings... 

console.log('Hellow' + 'Pankaj'); // HellowPankaj
var N = "Pankaj";
console.log(N + ' Kumar');   // Pankaj Kumar

// Conditional (ternary) Operators :- it is only operator which takes 3 operands.
// variableName = (condition)? value1:value2...

var age = 17;
if( age >= 18){
    console.log("eligible to Vote");
}else{
    console.log("not Eligible to vote");
};
// result not Eligible to vote
// same in ternary operator..
console.log((age>=18)? "you can vote" : "you can't vote");


// challenge time...

console.log(3**3);  // ** it is an exponential oprator results 27...
console.log(10 ** -1);  // result 0.1....

// write a program to swap two values...

var i = 3 ;
var j = 5;
var k = j;  // k = 5
var j = i;
var i = k;
console.log(i);  // 3
console.log(j);  // 5

// without using 3rd variable 

i = i + j;
j = i - j;
i = i - j;
console.log("the value of i is " + i);
console.log("the value of j is " + j);


// interview question  difference between == or === 

// == check only values of variables
// === check values along with data types...
 var c = 5;
 var d = '5';
 console.log(c == d); // returns true...
 console.log( c === d );  // returns false...

 // control statement & Loops :-

 //  if Else ;  Switch Statements ;  while Loop ;  Do-While Loop ;  for Loop ;  for in loop ;  for of loop

 // if Else :- if executes when given condition is true.. if condition is false then Else condition is executed.

 var kal = "sunny";
 if(kal == "rain"){
    console.log(" take a rain coat");
 }else{
    console.log(" No need to take a raincoat ");
 };
 // result  No need to take a raincoat..

 // challenge Time :-
//  write a program that find given year is leap year or not 

var year = 2000;
if (year%4 == 0 && year % 100 != 0 ) {
    console.log(" this is an leap year ")
} else {
    console.log( "this is not a leap year " );
};
//  result --  this is not a leap year..
 

// what is truthy and Falsy values in javascript :- 
 
// we have 5 falsy values in javascript :- 0, " ", undefined, null, NaN, false anyway  ...
if (Score = 0) {
    console.log("Omg! we loss the game.");
} else {
    console.log("yay! we won the game.");
};
// result  yay! we won the game.

// Switch Statements  :-  it matches the expressions value with a case clause and executes statements associated with that case.

//  Find the Area ?

var area = "square" ; 
var pi = 3.142, l = 5, b = 4, r = 3;

switch (area) {
    case 'circle':
        console.log("the area of the circle is : " + pi*r**2);
        break;
    case 'triangle' :
        console.log("the area of the triangle is : " + b*h/2);
        break;
    case 'rectangle' :
        console.log("the area of the rectangle is : " + l*b);
        break;
    default:
        console.log("Please enter valid statements.");
        break;
}   // result    Please enter valid statements.

// *********************  LOOPS IN JAVASCRIPT  ************************


// while Loop :- it creates a loop that executes a specified statements as long as the test condition evaluates to true...

var num = 1;
while (num <= 10) {
    console.log(num);
    num++;
};

// Do while Loop :- first do work and then check condition...

do{
    console.log(num);
    num++;
}while (num <= 10) ;        // output 

// for Loop :- for(initializer ; condition ; iteration){  };

for (let e = 0; e < 11; e++) {
    console.log(e);
}

// after ES 6 these are added..
//  for in Loop :-         //   for of loop :- 

// it's  use see in arrays section..  go and explore it...

// challenge Time :-  write table of 6..

for (let i = 1; i <11; i++){
    console.log("6 * " + i +" = " + 6*i );
}
// output table of 6..


//    FUNCTIONS in javaScript    ----------

// it is a block of code designed to perform a particular Task ... 
//  it consists name , parameters and  function keyword.

// function function_name(parameters) {
//     statements...  }
                                        
function add( a, b) {
    var sum = a+b;
    return sum;    //    "return" keyword stops function executing and returns value to the caller..
}
//  A function is executed when someone calls it....

var res = add(10,5);       // function calls and stores its value in res..
console.log ( "sum is : " + res);

//  ********Interview question *****       Function parameters  vs Function Arguments...

// function parameters are the names listed in the function's definition...
//  function Arguments are the real values passed to the function..
// in above eg 10 and 5 are Function Arguments while a and b are  Function parameters...

//  why  functions ?

// you can reuse code ;  easily readable ; make clean code pad..



//  ********  Function Expression  **********

// -- create a function and put it into the variable...

var res = add(10,5);    

//  Anonymous functions :- 

var func = function ( a, b) {
    var sum = a+b;
    return sum; }         // anonymous function

var total = func(18,22);    
console.log( "sum is " + total );

// __________________________________________________________________________________________________________________________________________________
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ********* ------  ECMA Script ------- **********-----  Modern JavaScript....

// ES6 is ecmaScript 2015 and 6th edition of javaScript.....
// 6 must important updates takes place ... 

//  1.  Let and Const =>  ( these are block scope...)

// var has function scope, allows variable redeclaration, and can be reassigned. It is hoisted to the top of its scope.

// let has block scope, allows variable reassignment, and does not allow redeclaration within the same block. 
// It is hoisted to the top of its scope but is not accessible before its declaration.

// const has block scope, does not allow variable reassignment, and does not allow redeclaration within the same block.
//  It must be assigned a value when declared and is hoisted to the top of its scope but is not accessible before its declaration.


//  NOTE :- In general, use const for variables that won't be reassigned, let for variables that will be reassigned,
//   and minimize the use of var due to its different scoping behavior and potential issues with hoisting.


// ********** 2.  Template Literals ( template strings ) ***********

for (let num = 1; num <11; num++){
    let tableof = 8;
    console.log( ` ${tableof} * ${num} = ${tableof * num }`);        //  template String is this........
}

// **********  3.  Default Parameters  ***********

// it allows to initialize parameters with default values..if no value then undefined will pass...

function mult(a,b) {
    return a*b;
}
console.log(mult(5));
// result NaN here a=5 and b= undefined... (you can also write b= 4) then result 20...


//  ********  4.  FAT ARROW FUNCTION   *********

const sum = () => `the sum of the two number is ${ (a=5) + (b=8) } `;
  console.log (sum());
// in this type no need to write return or {} if only single line function is executed...

//  ********  5.   Destructuring in ES6 (2015)   *********

//   Array Destructuring  ==>   ==>   ==>

//  if you want to acces all elements in array with help of variables not index number then use this Method...
const Abio = ['Ayansh', 'Giri', 5, 2018];

var [aName, atitle, aAge] = Abio;
console.log(`my Nephew name is ${aName} ${atitle} and he is ${aAge} years old.`);

// Output :-  my Nephew name is Ayansh Giri and he is 5 years old.
//  here we can add value Too :-

var [aName, atitle, aAge, , aroll = 1] = Abio;
console.log(`my Nephew name is ${aName} ${atitle} and he is ${aAge} years old. His roll No is ${aroll}`);
// my Nephew name is Ayansh Giri and he is 5 years old. His roll No is 1

//   OBJECT Destructuring  ==>   ==>   ==>

//  if you want to store all values in variables then you can use this Method :--
var AyanshBio = {
    fName : 'Ayansh',
    lName : 'Giri',
    aAge : 5
}
var {fName, lName, aAge} = AyanshBio;
console.log(fName);   // output : Ayansh    NOTE== variable name or keys name must be same.....


//  ********  6.  Object Properties in ES6 (2015)   *********

//  we can use or add Dynamic keys Object...
//  Dynamic Data means you can use values of those variables in place of keys...

let myBrother = "Dhiraj Giri";
const prbro = {
    [myBrother] : "Hellow how are you ?",          // here [] brackets is used to deal with dynamic Data..
    26 : "Is my Age "
}
console.log(prbro);      //  Output :-   { '26': 'Is my Age ', 'Dhiraj Giri': 'Hellow how are you ?' }

//  No need to write key and value, if Both are Same :-

let Anand = "Anand Dalmia";
let Shubham = "Subham Singh";

const myfriends = {Anand,Shubham}
console.log(myfriends);          //   Output :-  { Anand: 'Anand Dalmia', Shubham: 'Subham Singh' }

console.log("Name a Girl who is Best fit to make their Girlfriends. ");


//  ********  7.  Spread Operator in ES6 (2015)   *********

//  if you want to Add more Data in an Array then three dots and then array name pass ..

const  colors = ['red', 'yellow','Black','Green'];
var addMore = [...colors, 'Brown','pink'];
console.log(addMore);         // Output :- [ 'red', 'yellow', 'Black', 'Green', 'Brown', 'pink' ]

//  ********  8.  Rest Operator in ES6 (2015)   *********

//  watch other youtube video....


// *********  ARRAY in javaScript  *********

 // in javascript we have an Array Class and arrays are the prototype of this class.
 // we use array when we need to stored multiple values in 1 variable.
 // it can stores different types of data in single array...
 
 var Intro = ['vinod', 26, 'pankaj', 5.8, 'giri', 'thapa'];
 var two_array = new Array;         // another method to create array..

// here indexing starts from 0. and it is known as lower index. 


// ******  property of an array ******   keys use on arrays ***********

   //  Traversal of an array...


console.log(Intro[2]);    // output  pankaj..  use to access or print data on terminal..
 console.log(Intro.length);     // use to find length of an arrays in javascript...


// use for...in loop to print all  available  index numbers  in an array...........

for ( let elements in Intro){
    console.log(elements);
}

// use for...of  loop to print all  available  data in an array...........

for ( let elements of Intro){
    console.log(elements);
}

//  for each loop .......  very important

Intro.forEach( function (element, index, array){
    console.log(element);   // it prints data in array. also you can use index to print index number 
    //  and array  to print in which array you are working on...
});

//  same work using fat arrow function....

Intro.forEach ((element, index, array)  => {
    console.log(element + ",  index : " + index + ",  " + array); 
});

//  Searching and Filter in an array ......

//  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 1st method :--   using  indexOf().....

// it returns the 1st index of an array where element is found if not found then returns -1..
var myfnd = ['pankaj','shubham', 'anand','shalu', 'bhalu', 'chalu', 'kalu', 'bhalu'];

console.log(myfnd.indexOf('bhalu'));   // output : 4 

// also you can pass starting index to search begins ...
console.log(myfnd.indexOf('bhalu',5));   // output : 7  ist index where element found..
console.log(myfnd.indexOf('bha'));   // output : -1  because element not found....

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 2nd method :-   using  last.IndexOf().............

// it returns the last index of an array where element is found if not found then returns -1..
// it start searching from backwards....

console.log(myfnd.lastIndexOf('bhalu'));   // output : 7  

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 3rd method :- using includes()...

//  it allows you to check if an array contains a specific element and returns true or false..
//  You can also specify a starting index from which the search should begin.. it does forward searching..

const fruits = ['apple', 'banana', 'orange', 'mango'];

console.log(fruits.includes('apple', 1)); // Output: false
console.log(fruits.includes('orange', 2)); // Output: true

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 4th method :-  using find()......

// it returns the first element that satisfies the condition, or undefined if no element is found.

const numbe = [10, 20, 30, 40, 50];

const foundNumbe = numbe.find((number) => number > 25);

console.log(foundNumbe); // Output: 30

// You can also access additional information about the element or 
// its index by using the optional second parameter of the callback function:

const numbers = [10, 20, 30, 40, 50];

const foundNumber = numbers.find((number, index) => {
  console.log(`Checking element at index ${index}`);
  return number > 25;
});

console.log(foundNumber); // Output: 30

// In this example, the callback function (number, index) => ... receives both the element (number) and its index as parameters. 
// You can use this additional information for more complex conditions or to perform other operations based on the element's index.


// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//  5th method :- using findIndex()...

// returns the index of the first element in the array that satisfies the provided condition..
// If no element satisfies the condition, the find() method returns undefined, and the findIndex() method returns -1.


const nu = [10, 20, 30, 40, 50];

const foundI = nu.findIndex((number) => number > 25);

console.log(foundI); // Output: 2

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//  6th method :- using filter()...........

// used to create a new array that contains elements from the original array that satisfy a specified condition.
//  It returns a new array with the filtered elements. and empty array when condition not satisfy..

const price = [10, 20, 30, 40, 50];

const filteredprice = price.filter((pr) => pr > 25);   // fat arrow function....

console.log(filteredprice); // Output: [30, 40, 50]

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//  Sorting of an ARRAY and Comparing it  :-

// sort method missing

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//             ***************************************


// How to Insert, Add , Replace and Delete Elements in Array(CRUD) :-  

//             ***************************************

// 8th method :-push()......

// add elements to end of an array and returns the new length of an array..

const animals = ['cow', 'ape', 'rat'];
const count =  animals.push('bear','cat');

console.log(animals);  // [ 'cow', 'ape', 'rat', 'bear', 'cat' ]
console.log(count);   // output : 5  length of an array..

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// 9th method :-  unshift()..........

// add elements to start of an array and returns the new length of an array..

const coun =  animals.unshift('bear','cat');

console.log(animals);   // ['bear', 'cat', 'cow', 'ape', 'rat' ]

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 10th method :- pop()......

// removes last elements and returns it and also changes length of an array...

console.log(animals.pop());      //  cat
console.log(animals);           // [ 'bear', 'cat', 'cow', 'ape', 'rat', 'bear' ]

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 10th method :- shift()......

// removes 1st elements and returns it and also changes length of an array...

console.log(animals.shift());    //  bear
console.log(animals);           // [ 'cat', 'cow', 'ape', 'rat', 'bear' ]

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 11th method :-  most important method  ---    splice method().......

//  adds and  removes elements from an array....

// add deember to end of an array..


const months = ['jan', 'mar', 'april','june','july'];
const newMonth = months.splice(5,0,'dec');  //  (start_index, deletion, add-string)
console.log(months);  // output : [ 'jan', 'mar', 'april', 'june', 'july', 'dec' ]


// update elements of an array... 

console.log(newMonth);   //  it shows deleted elements in form of an array here it is empty..
const upMonth = months.splice(1,1,'March');
console.log(months);

// if large number of elements are available then difficult to get index number so we can use...

const monthIndex = months.indexOf('March');

if (monthIndex != -1) {
    months.splice(monthIndex,1,'feb');   // here we update March with feb...
    console.log(months);
} else {
    console.log('No such data found');
}

//  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

//  12th method :- Map()..........     

//  use map()   instead of       forEach()
//  Returns a new array containing the results of calling a function on every element in this array
// without changing previous array...
const array1 = [1,4,9,16,25,36];
// print num > 9

let newArr = array1.map((element,index,arr)  =>  {
    return element > 9;
});

console.log(array1);   // output :-  [ 1, 4, 9, 16, 25, 36 ]
console.log(newArr);   //  output :-  [ false, false, false, true, true, true ]

// if we want to print all elements along with index no...

let newArr2 = array1.map((element,index,arr)  =>  {
    return `index no = ${index} and the value is ${element} belongs to ${arr} `
});
console.log(newArr2);
 
//  output :- [
//   'index no = 0 and the value is 1 belongs to 1,4,9,16,25,36 ',
//   'index no = 1 and the value is 4 belongs to 1,4,9,16,25,36 ',
//   'index no = 2 and the value is 9 belongs to 1,4,9,16,25,36 ',
//   'index no = 3 and the value is 16 belongs to 1,4,9,16,25,36 ',
//   'index no = 4 and the value is 25 belongs to 1,4,9,16,25,36 ',
//   'index no = 5 and the value is 36 belongs to 1,4,9,16,25,36'
// ]

//  challenge time :-

//  1.  Find square root of each element in an array ?

let arr = [25,36,49,64,81];
let arrsq = arr.map((element) =>  Math.sqrt(element));
console.log(arrsq);   //  output : [ 5, 6, 7, 8, 9 ]

//  2.  Multiply each element by 2 and returns only those elements which are greater than 80 ?

let arr2 = arr.map((element)  =>  element*2).filter((element) => element > 80 );
console.log(arr2);   // output :- [ 98, 128, 162 ]

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 13th method :- reduce().....

//  it converts the 3d and 2d array in 1-d Array...
//  very important method :-  it can be used to give a single value output by operating certain operations on it..
 
let arr3 = [6,8,4,9];
let sumArr3 = arr3.reduce((accumulator,element) => accumulator += element);
console.log(sumArr3);  // output 27...

//  another chaining example of these properties...... professionals work...

let arr4 = arr.map((element)  =>  element*2).filter((element) => element > 80 ).reduce((accumulator,element) => accumulator += element);
console.log(arr4);   // output 388..

//  how to flatten an array....or convert 2d or 3d in 1d........

var arr_2d = [
    ['11', '13'],
    ['14', '15'],
    ['16', '17'],
    ['18', ['19']]
];

let flatted_arr = arr_2d.reduce((accum,element) =>  accum.concat(element) );
console.log(flatted_arr);       //  output : ['11', '13', '14', '15', '16', '17', '18', ['19']];


//  you can also easily do this with the help of flat()...you can pass value as parameter to show number of levels to flat it... 
console.log(arr_2d.flat());        //  output : ['11', '13', '14', '15', '16', '17', '18', ['19'];
console.log(arr_2d.flat(Infinity));    //  output :- ['11', '13', '14', '15', '16', '17', '18', '19';
  
//     note : it does not flatted if more arrays are present in place of elements like 19 etc...
//  to solve this problem 

//  ````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````
//             6.   Strings in javaScript......
// -------------------------------------------------------------------------------------------------------------------------------------

//  => a javaScript Strings are those values which are written inside a (" ") or (' ').....empty quotes are also strings...
//  it is used for storing and manipulating text....they are created as primitives, object, string literals, or String()  constructor..

let Noob = new String("Pankaj Giri");
console.log(Noob);   //  output :   [String: 'Pankaj Giri']

// ******************************************************************************************************************

// properties of Strings :-
// ```````````````````````````````````

//  1st method :-  .length  --> used to find length  of a String  

let myName1 = "RUDRA GOSWAMI" ;
console.log(myName1.length);   // output : 13

// ******************************************************************************************************************

//  2nd property :- Escape character 

// you can use \ \  to use double quotes in sentence or strings..

   let sentence = "we are the So, called \"humans\" from the earth. "
   console.log(sentence);

//     you can also able to use " " inside '' single quotes. or vice versa.....

let sentence1 = 'we are the So, called "humans" from the earth. ';
console.log(sentence1);         //   we are the So, called "humans" from the earth.

//  ****************************************************************************************************************** 

//  Finding a character in a string :-
// ```````````````````````````````````````

const bio = 'I am Rudra Giri';

// 3rd property :-  IndexOf()....    

console.log(bio.indexOf("R", 4));

//  it's start searching from index 4 and provides output :-   5

//  4th property :- LastIndexOf()....

console.log(bio.lastIndexOf("Rudra", 4));  // output  -1 it do a backward search which starts from index 4...
console.log(bio.lastIndexOf("Rudra", 12));  //  output  5 ...

//  *******************************************************************************************************************

//  Finding a String in a String :-
// ```````````````````````````````

//  5th property :- search()....

// it searches a string and returns position of that string...
// it is also a case sensitive but it can't take second value like indexOf()....
console.log(bio.search("Rudra"));

//  *******************************************************************************************************************

//  Extracting String  parts :-
// ```````````````````````````````

// 1.) slice(start, end)     2.) substring(start, end)   3.)substr(start,length)....
// -----------------------------------------------------------------------------------------------------

//  6th method :-  slice().....

//  it extract a part of string and returns extracted parts in a string but not provide last element arguments
//  it creates new array original array not be changed.  it takes two parameters :- the start and end position {end not necesary..}

var searchstr = "my name is Rudra and what do you know about me";

 let resu = searchstr.slice(10,15 );
console.log(resu);  // output   Rudr

      let  resu2 = searchstr.slice(10,-2);
      console.log(resu2);  //  output :-   Rudra and what do you know about m
//  here end is -ve number in this case array contains array contains an elements from start to end but -ve value remove last values..

//  ```````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````]
//                               CHALLENGE  TIME   ---------------
// ````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````]

//  Display only 280 character of a string ....this concept is used in twitter ...

let mytweets = "it is important to note here that recursion uses stack to store the recursive calls So, to avoid memory overflow problem, we should define a recursive solution withminimum possible number of recursive calls such that the base condition isachieved before the recursion stack starts overflowing on getting completely filled.";

let tweetLimit = mytweets.slice(0, 280);
console.log(tweetLimit);
// it is important to note here that recursion uses stack to store the recursive calls So, to avoid memory overflow problem, we should define a recursive solution withminimum possible number of recursive calls such that the base condition isachieved before the recursion stack starts
console.log(tweetLimit.length);   //  output  280

//  *******************************************************************************************************************

//  7th method :-  substring()...

let resu3 = searchstr.substring(11,15 );
let resu4 = searchstr.substring(13,-5 );
console.log(resu3);    // Rudr...   a not print. 
console.log(resu4);  // output :- my name is Ru.... same as Slice but but can't pass -ve value to it....

// *********************************************************************************************************************

//  8th method :-  substr()....
// ``````````````````````````
//  it is similar to slice(). but second parameter specifies the length of the extracted part.


let resu5 = searchstr.substr(0,7);     //  same as slice
let resu6 = searchstr.substr(-8);     // result will counted from backside
console.log(resu5);       //   output :- my name
console.log(resu6);      // output :- about me 

// *********************************************************************************************************************

//    Replacing String Content :-
// ````````````````````````````````

//  9th method :- replace(searchFor, replaceWith)

// this method is used to replace new content to specified ones...

var searchstr = "my name is Rudra and what do you know about me";
let replaceData = searchstr.replace('Rudra', 'Rudra Goswami');
console.log(replaceData);      //  my name is Rudra Goswami and what do you know about me

//  don't make any changes in original data . returns a new string...
// only one value starting from 1st is change. it is case sensitive...

//  ```````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````]
//                           Extrcting String Characters.  ---------------
// ````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````]
// there are 3 methods for it   1.)   charAt()     2.)  charCodeAt()    3.)  Property access [ ]........
//  ---------------------------------------------------------------------------------------------------------

//  10th method :- charAt()...

let str = "Welcome To Goswami Family";   //  this returns charcter present at given index. 
console.log(str.charAt(11));   //  output :- G     

//  **************************************************************************************************************************************

// 11th method :- charCodeAt().....

//  it returns the unicode of the charater at a specified index in a string. returns UTF-16 code (an integer between 0 and 65535).

console.log(str.charCodeAt(11));   //  output :- 71    

//  **************************************************************************************************************************************
//  12 ...       CHALLENGE TIME -----

//  Return the Unicode of the last character in a string ?

let str1 = 'HELLOW WORLD';
console.log(str1.charCodeAt(str1.length - 1));  // output :- 68...

//  **************************************************************************************************************************************

// 12th method  :-  Property Access ...

//  ECMAScript 5 (2009) allows property access [ ] on strings.

console.log(str1[5]);      // output :-  W.

//  **************************************************************************************************************************************

// other useful methods :-

console.log(str1.toLowerCase());          // output :-  hellow world     13th method .........
console.log(str1.toUpperCase());          // output :- HELLOW WORLD       14th  method........   

//  15th method :-  the concat()....
// it joins two or more Strings...

let fn = 'Rudra';
let ln = 'Goswami';
console.log(fn + ln);               // output :- RudraGoswami
console.log(fn.concat(ln));         //  output :- RudraGoswami
console.log(fn.concat(" ",ln));     //  output :- Rudra Goswami
console.log(`${fn} ${ln}`);         //  output :- Rudra Goswami

//   16th method :- trim()........
//  it removes whitespace from both sides of a string.

var str2 = "               Hellow    World           ";
console.log(str2.trim());           // output :- Hellow    World

//  ***********************************************************************************************************************************

//  Converting a String to an Array ..
// ```````````````````````````````````

//  17th method :-  split()...

var txt = "a,b c,d|e,f,d";
console.log(txt.split(" "));      // split on spaces    output :-    [ 'a,b', 'c,d|e,f,d' ]
console.log(txt.split(","));      // split on commas    output :-   [ 'a', 'b c', 'd|e', 'f', 'd' ]
console.log(txt.split("|"));     // split on pipe       Output :-   [ 'a,b c,d', 'e,f,d' ]


//  ```````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````]
//             Section 8...  DATE and TIME in JavaScript :-
// ````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````````]

//   Javascript Date Objects represents a single moment in time in a platform-independent format. it contains from 1 january 1970 UTC.

//  there are 4 ways to create a new date object:-

// 1.  new Date();
// 2.  new Date(year,month,day,hours,minutes,seconds,milliseconds);        // it takes 7 arguments.
// 3.  new Date(milliseconds);
//   we can not avoid month section 
// 4.  new Date(date string);


//  new Date()  :-  Date objects are created with the new Date() constructor.

let currDate = new Date();
console.log(currDate);        // output :-  2023-06-18T17:38:00.314Z   when program runs that date and time(another format) is shows here.
console.log(currDate.toLocaleString());    // output :- 6/18/2023, 11:11:11 PM     in normal format we get by using .toLocalString()
console.log(currDate.toString());    // output :- Sun Jun 18 2023 23:13:01 GMT+0530 (India Standard Time)  in normal format we get by using .toString()

// 18th method :- Date.now()..
//  it returns number of milliseconds elapsed from 1 january 1970 to till date.

console.log(Date.now());  // output :- 1687110515561  milliseconds has passed from 1 jan 1970.

//   new Date(year,month,day,hours, minutes, seconds, milliseconds)  

var d= new Date ( 2023,7,15);
console.log(`My birthday is on ${d}`);   // My birthday is on Tue Aug 15 2023 00:00:00 GMT+0530 (India Standard Time)

//  *****************************************************************************************************************************************

//  date methods :-

const curdate = new Date();

//  how to get the individual date :-

console.log(curdate.toLocaleString());      //  6/18/2023, 11:35:21 PM
console.log(curdate.getFullYear());         //  2023
console.log(curdate.getMonth());            //   5
console.log(curdate.getDate());             //   18 
console.log(curdate.getDay());              //   0

// how to set the individual date :-

console.log(curdate.toLocaleString());      //  6/18/2023, 11:35:21 PM
console.log(curdate.setFullYear(2012));         //  1352139201163
console.log(curdate.setMonth(10));            //  1352139201163
console.log(curdate.setDate(5));             //  1352139201163

//  TIME METHODS :-

const curTime = new Date();

//  how to get the individual time :-

console.log(curTime.getTime());   // returns number of milliseconds pass from 1 jan 1970.   output :- 1687112921968
console.log(curTime.getHours());  // returns hours of a date as a number 0-23 .    output :-  23
console.log(curTime.getMinutes());     // 58
console.log(curTime.getSeconds());     // 41
console.log(curTime.getMilliseconds());  // 968

//  how to set the individual time :-

console.log(curTime.setTime(5));         //  5
console.log(curTime.setHours(5));        //  5
console.log(curTime.setMinutes(5));    //  -1494995
console.log(curTime.setSeconds(5));      // -1494995
console.log(curTime.setMilliseconds(5));  //-1494995


// -----------------PRACTICE  TIME :- -----------------------------------

new Date().toLocaleTimeString();            //  used to show only time ...
new Date().toLocaleDateString();            //  used to show only Date ...
new Date().toLocaleString();                //  both Date and Time ......

//  =====================================================================================================================================|
//  ''''''''''               Section 9..     JavaScript  Math Object.....                                                                |
//  =====================================================================================================================================|

//  it allows you to perform mathematical tasks on numbers...

//  1st method..
console.log(Math.PI);      //  3.141592653589793   value of pi...

// 2nd method :-  Math.round()
let n1 = 34.5664 ; 
console.log(Math.round(n1));      //  output 35   it rounded of the no.

// 3rd method :- Math.pow()..
console.log(Math.pow(2,3));    // 8
console.log(2**3);             // 8

//  4th method :- Math.sqrt()..
console.log(Math.sqrt(25));     // 5
console.log(Math.sqrt(66));    // 8.12403840463596  returns root of the number

//  5th Method :- Math.abs()...

console.log(Math.abs(-55));          //  output :- 55
console.log(Math.abs(-55,5));        //  output :- 55
console.log(Math.abs(-955));         // Output :- 955    it converts -ve value to +ve value..

// 6th Method :-  Math.ceil()......
console.log(Math.ceil(4.51));       // output :- 5   output comes by incrementing it's value.
console.log(Math.ceil(99.01));     // output :- 100

//  7th Method :-  Math.floor().......
console.log(Math.floor(4.7));        //  output :- 4 it comes to whole no. by removing decimal part.
console.log(Math.floor(99.1));       //  Output :- 99.........

//  8th Method :-  Math.max()....
console.log(Math.max(0,150,30,20,-8,-200));         // output :- 150....

//  9th method :- Math.min()..
console.log(Math.min(0,150,30,20,-8,-200));         // output :- -200....

// 10th method :- Math.random()....
//  it returns a random number between 0(inclusive) and 1

console.log(Math.floor(Math.random()*10));   // 0 to 9 any number

//  11th Method :- Math.trunc()....
//  it returns the integer part of a number..
console.log(Math.trunc(4.6));           //  4.........
console.log(Math.trunc(-99.1));         //  -99..........

//  if you pass +ve value then, Math.trunc( ) is equivalent to Math.floor(),   Otherwise Math.trunc() is equivalent to Math.ceil()...


//  =====================================================================================================================================|
//  ''''''''''               Section 10..     D O M  In  JavaScript .....                                                                |
//  =====================================================================================================================================|

//  we will cover following topics in this section :-
//  1.   Window vs Document...
//  2.   DOM vs BOM            (Document Object Model  vs  Browser Object Model.)
//  3.   DOM Navigation
//  4.   Searching and getting Elements Reference....

// |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

//  1.   Window vs Document...

//  window :- it is a global Object or main container any Operation related to entire browser window can be a part of window object...
//            ALl the members like objects,methods or properties, if they are the part of window object then we do not refer the window object.
//            window has objects,methods or properties. ex:- setTimeout() or setInterval() are the methods.

//  Document (DOM) :- it is the child of window Object. whereas, here we need to refer the document, if we want to use the document objects, methods or properties.
//                   it has a screen object with properties describing the physical display. it deals with only HTML elements themselves.

// |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

//  2.   DOM vs BOM :-

//  DOM :- The Document Object Model represents the structure of an HTML or XML document. It provides a programming interface for  web developers
//     to manipulate the elements, attributes, and content within a document. The DOM is an object-oriented representation of the web page, where each
//    element becomes a node in a tree-like structure. JavaScript can interact with the DOM to dynamically update and modify the content and behavior of a web page.  


//  BOM :-  The Browser Object Model represents the browser window as an object. It provides additional objects and properties       
//          that allow JavaScript to interact with the browser itself, rather than just the web page content.
//          The BOM includes objects like window, navigator, location, history, and screen, among others.

//  let's see more practical on History Object :-

//  functions alert/confirm/prompt are also a part of BOM. they are directly not related to the document, 
//  but represent pure browser methods of communicating with the user.

//  Work on console..

// alert(location.href);  // show current url
// if( confirm("want to visit mr Goswami ?")) {
//     location.href = "google.com";     //  location visit
// }

// |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

//  3.   DOM Navigation :-  work on console to better understand...
// ``````````````````````````````````````````````````````````````````````````````````````````

//  1.   document.documentElement
//     => it returns root element of the document..

//  2.  document.head
//  3.  document.body
//  4.  document.body.childnodes ( includes tab, enter and whitespace )
//   =>   it returns list of the direct children only...

//  5.  document.children  (without text nodes, only regular Elements)
//  6.  document.childNodes.length    => print length of child nodes


//  PRACTICE Time  :-

//   1. How to check whether an element has child nodes or not?
//  Answer = hasChildNodes()....

//   2. how to find a child in DOM tree ?
//   3. firstChild vs firstElementChild
//   4. lastChild  vs lastElementChild
//  data.firstElementChild.firstElementChild
//  data.firstElementChild.firstElementChild.style.color = "red"   vs  document.querySelector(".child-two").style.color = "yellow";

//   5. How to find the parent Nodes ?
//  Answer => document.parentNode      or  document.parentElement

//  6.  how to find or access the siblings :-

// document.body.nextSiblig
// document.body.nextElementSibling
// document.body.previousSibling
// document.body.previousElementSibling

// |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

//  //  4.   Searching and getting Elements Reference.... 

//       we will see this in new file :-    Search.html

//   INTERVIEW QUESTION :---
//  Difference between querySelector() and document.getElementbyid()
//  Ans :-  Returns the First element within the document that matches the specified group of selectors, or null if no matches are found.
//  but get element by id select those elements that contains that Id...

//  =====================================================================================================================================|
//  ''''''''''               Section 11..     Events  In  JavaScript .....                                                                |
//  =====================================================================================================================================|

// topics :::---::  4 ways of writing events  ===  what is event Object  ===  MouseEvent  ===  Keyboard Event  ===  InputEvents... 

// ------------------------------------------------------------------------------------------------------------------------
 //                               4 ways of writing events :-

//  1: using inline events like alert();

//<button  class="fstway" onclick = "alert ( 'I am awesome, but no one use me' )"></button>  // used in html inline

// 2:  By calling a function;
const callingFunction = () => {
    alert('2nd but mst coan way to writing')
}

//  3: using Inline events like onclick ;

//  note :- we can't write same event  on multiple times using this way
//  <button  class="fstway" id="thirdway"></button>        basic html format...

// const thirdway = docment.getElementById('thirdway');    // access by id name from html page.
// thirdway.onclick = function() {
    // alert('3rd way of wriing Function');
// }

// 4:  using event Listeners ;

//  note :- we can write same event  on multiple times using this way
//  <button  class="fstway" id="fourthway"></button>        basic html format...


// const fourhway = document.querySelector('#fourthway');   // access by id/class  name from html page.
// fourhway.addEventListener('click', () => {
//     alert('most useful way of writig');
// })

// ------------------------------------------------------------------------------------------------------------------------

//  what is Event Object ?
//  Answer :-  Event object is the parent object of the event object. example : MouseEvent, focusEvent, keyboardEvent etc..

// ------------------------------------------------------------------------------------------------------------------------

//  the MouseEvent :- event occurs when mouse interacts with the Html Document..
//  details With Practice are available on   "MouseEvent.html"   file....

// ------------------------------------------------------------------------------------------------------------------------

//  KeyBoard Event :-  event occurs when we press keys on keyboard that interacts with the Html Document..
//  details With Practice are available on   "KeyBoardEvents.html"   file....

// ------------------------------------------------------------------------------------------------------------------------

//  Input events in JavaScript :-

//  the onchange Event occurs when the value of an element has been changed.
// for RadioButtons and checkboxes, the onchange event occurs when the checked state has been changed.

//  details With Practice are available on   "InputEvents.html"   file....

// ------------------------------------------------------------------------------------------------------------------------

//  Interview Question :--

//  onclick vs addEventListener()....

//  =====================================================================================================================================|
//  ''''''''''               Section 12..    Timing Based Events  In  JavaScript .....                                                                |
//  =====================================================================================================================================|

//          setTimeout()  ===  setInterval()  ===  clearTimeout()  ===  clearInterval().......
// ------------------------------------------------------------------------------------------------------------------------

// the window object allows execution of code at specified time intervals.these intervals are called Timing Events.
//  the two key methods to use with javaScript are :-

// setTimeout(function, milliseconds);
//  it executes a function, after waiting a specified number of milliseconds.
//  to counter it clearTimeout() is used...


// setInterval(function, milliseconds);
// Same as setTimeout(), but repeats the execution of the function continuously..
//  to counter it clearInterval() is used...


// ------------------------------------------------------------------------------------------------------------------------

//  Interview Question :--    setTimeout()   vs  setInterval()....

//  =====================================================================================================================================|
//  ''''''''''               Section 12..    OOPS  In  JavaScript .....                                                                |
//  =====================================================================================================================================|

//                 Object Literals   ====    " This "  Object..
// ------------------------------------------------------------------------------------------------------------------------

// Object Literals are simply a key Value Pair Data Structure. Storing variables and functions together in one container.

//  How to create an Object ?
//  1st Way :-

let bioData = {
    myName : "Rudra Goswami",
    myAge : 21,
    getData : function(){
        console.log(`My name is ${bioData.myName} and my age is ${bioData.myAge}.`)
    }
}

console.log(bioData.myName);      //  Rudra Goswami ...
bioData.getData() ; 

//  2nd way :- No need to write function in Object (line 1185).  after es6 Update..

let bioData1 = {
    myName : "Rudra Goswami",
    myAge : 21,
    getData () {
        console.log(`My name is ${bioData.myName} and my age is ${bioData.myAge}.`)
    }
}
bioData1.getData() ; 

// if we want to add Object under Object   {in place of myName we add first Name  and  Last Name..}

var bioData2 = {
    myName : {
        myRealName : " Pankaj Giri",
        avatarName : " Rudra Goswami "
    },
    myAge : 21,
    getData () {
        console.log(`My name is ${bioData.myName} and my age is ${bioData.myAge}.`)
    }
}
bioData2.getData() ; 
console.log(bioData2.myName.myRealName);

// #################################################################################################################################

//  This Object :--  It Contains the Current Contetxt. it can have different Values Depending on Where it is placed...

//  1st Example :--
console.log(this);      // output :- {}   

//  2nd Example :--
function myName2() {
    console.log(this);   // here current context of this is window Object not myName2 function..
}
myName2();

// 3rd Example :-
var myBro1 = "Ayansh";
function myBro() {
    console.log(this.myBro1);     // output :- undefined  it belong to global scope.
}
myBro();    //  remember in console it shows Ayansh because we can acces myBro1 since it is a global Variable

//  4th Example :--

const Object1 = {
    myAge : 21,
    MyDOB : 1508,
    myBro2() {
        console.log(this);     // output :-{ myAge: 21, MyDOB: 1508, myBro2: [Function: myBro2] 
    }
}
Object1.myBro2();

// 5th Example :--

const Object2 = {
    myRoll : 10,
    myBro3 : () => {
        console.log(this);
    }
}
Object2.myBro3();          // Output :- {}   it means here this refers to window Object.. Due to Fat arrow Function()....

//  6th Example :--

let bioData4 = {
    myName : {
        realName : "Pankaj Giri",
        channel : "Mr India"
    },
    myAge : 21,
    getData() {
        console.log(`My name is ${this.myName.realName} and my age is ${this.myAge}`);
    }
}
bioData4.getData();            // My name is Pankaj Giri and my age is 21.....

// ====================================================================================================================================

//                                    ECMAScript 2016 / ES 7 ...........

// ==================================================================================================================================
//              includes  =====    Exponential operator
// ___________________________________________________________________________________________________________________________________

//  1, Array include  :-

// it search pass data in an array...
var addMore = [...colors, 'Brown','pink'];
var ispresent = addMore.includes('purple');
console.log(ispresent);     // false

// Exponential Operator :-

// it calculates power  symbol (**)
console.log(5**3);    //output   125


// ====================================================================================================================================

//                                    ECMAScript 2017 / ES8  ...........

// ==================================================================================================================================

//                String padding  ===  Object.valuess()   ===  Object.entries()
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//   1st  String padding  :--

//  use to make space in start and end of the String by using padStrart() and padEcnd()....

var app = "Apple".padStart(12);
console.log(app);           //  output:- --         Apple   here 7 space is available at start of the string...
var app = "Apple".padEnd(15);
console.log(app);            //  Output :-   Apple         here 10 space is available at END of the string...



//  2nd  Object.values()   :-
// used to run a loop on Object and easily get data available on Object...

var bioData2 = {
    myName : {
        myRealName : " Pankaj Giri",
        avatarName : " Rudra Goswami "
    },
    myAge : 21,
}
console.log(Object.values(bioData2));    //  output:-  [ { myRealName: ' Pankaj Giri', avatarName: ' Rudra Goswami ' }, 21 ]

//  3rd Object.entries()   :--
//  it returns all available key values in an object in Array of Arrays form.... 

console.log(Object.entries(bioData2)); 
// Output :-  [[ 'myName',{ myRealName: ' Pankaj Giri', avatarName: ' Rudra Goswami ' }],[ 'myAge', 21 ]]

var checkEntries = {
    one : "v1",
    two : "v2",
    three : "v3"
}
console.log(Object.entries(checkEntries));    //  output :-  [ [ 'one', 'v1' ], [ 'two', 'v2' ], [ 'three', 'v3' ] ]


// ====================================================================================================================================

//                                    ECMAScript 2018 / ES 9 ...........

// ==================================================================================================================================

//                 Rest/ Spred Operator...  
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//  before 2018 we can use these values on Arrays only But now we can do it with Objects Also....

var free = { name : "fready", age : 23 }                 //   Object
var free2 = { ...free, roll : 12,Batch : 2}
console.log(free2);               //       output :-  { name: 'fready', age: 23, roll: 12, Batch: 2 }

// ====================================================================================================================================

//                                    ECMAScript 2018 / ES 9 ...........

// ==================================================================================================================================

//                Flat ()  ===   flatmap()   === fromEntries()  == trimStart()   ===  trimEnd()
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// 1st  flat()  :--

var arr_2d = [
    ['11', '13'],
    ['14', '15'],
    ['16', '17'],
    ['18', ['19']]
];
//  flat()...you can pass value as parameter to show number of levels to flat it... 
console.log(arr_2d.flat());        //  output : ['11', '13', '14', '15', '16', '17', '18', ['19']]
console.log(arr_2d.flat(Infinity));    //  output :- ['11', '13', '14', '15', '16', '17', '18', '19']
  

//  fromEntries() :-

//  you can use Object.Entries to convert Object values in Array form but again if you want to convert Arrays to Object form then it is used...

var checkEntries = {
    one : "v1",
    two : "v2",
    three : "v3"
}

var abc = Object.entries(checkEntries);
console.log(Object.fromEntries(abc));      //  output :-  { one: 'v1', two: 'v2', three: 'v3' }

// trimStart()   and trimEnd()    Both are used to delete Spaces which are created from padStart()  and padEnd()

//    note   2017 and 2015 Updates are much more powerful and most important updates so learn them carefully..


// ====================================================================================================================================

//                                    ECMAScript 2020 / ES 11 ...........

// ==================================================================================================================================

//                BigInt === Nullish Coalescing..
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//  1st BigInt  :-  when you want to perform calculations with max value store injavaScript then you can add n to both numbers for true results

let maxNum = Number.MAX_SAFE_INTEGER;
console.log(maxNum);
console.log(9007199254741016 + 25);             // output :- 9007199254741040  wrong answer....
console.log(9007199254740991n + 25n);            // output :-  9007199254741016n

var bI = 9007199254740991n + 25n;
console.log(typeof bI);       //  bigint     any number greater than max value


//   2nd  Nullish Coalescing    ( Symbol :- ?? )  :-- 

// it  is a logical operator it returns RHS when LHS is null or undefined if not then returns LHS (left hand side.)

var ff = null ?? 'free Fire';        //  Output :- free Fire
console.log(ff);         
var ff = false ?? 'returns Lhs becuse';  // output false lhs is not null or undefined
console.log(ff);         


// ====================================================================================================================================

//                                    ECMAScript 2014 / ES 6 ...........   use  "strict Mode"

// ==================================================================================================================================

"use strict";

//  x = 3.14;
//  console.log(x);         returns 3.14 if strict mode is not used but here it returns error because this mode says declare it first..

var x = 5.34 ; 
console.log(x);   //  output 5.34

// ====================================================================================================================================
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//                               Section  13 :-      ADVANCED JAVASCRIPT  

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ==================================================================================================================================

