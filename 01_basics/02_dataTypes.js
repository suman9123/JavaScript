/* javascript have 2 types of datatype 1) premitive datatype (call by value)
                                       2) Non-premitive datatype (call by reference)
*/

//those are premitive datatypes ->

let name = "suman" // string datatype

let age = 24 // number datatype (2^53)

// bigint datatype 

let isLoggedin = false; // boolean datatype

let data = null; // null datatype or it calls standalone value

let value; // undefined datatype

// symbol datatype, unique


// those are non-premitive datatype  1) object, 2) array, 3) function

console.log(typeof age) // we can know the datatype , age is number

console.log(typeof null) // it will return object

console.log(typeof undefined)  // it will return undefined



//***************************************************** Heap Memory, Stack Memory **********************************************************

// note: Stack (Premitive DataType), Heap (Non Premitive DataType)

let myName = "Suman";
let userName = myName;

console.log("userName: "+userName); // Suman

userName = "Brishti";

console.log("myName: "+myName);  // Suman
console.log("userName: "+userName); // Brishti

// -------------------------------------------------

let userOne = {
    name : " Suman Chakraborty",
    city: "Howrah"
}

console.log("userOne city: "+userOne.city); // Howrah


let userTwo = userOne;

userTwo.city = "kolkata"

console.log("userOne city: "+userOne.city); // kolkata
console.log("userTwo city: "+userTwo.city); //kolkata






