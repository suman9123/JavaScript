let score = undefined

// we can check the datatype of the varible in this two way
console.log(typeof score);
console.log(typeof(score)); //as a method

let valueInNumber = Number(score)  // convert into the number

console.log(typeof valueInNumber);
console.log(valueInNumber);  

/*
"33" -> 33
"33abc" -> NaN (not a number)
null -> 0
true -> 1
false -> 0
undefiend -> NaN
*/


let isLoggedin = ""

let booleanIsLoggedIn = Boolean(isLoggedin)

console.log(booleanIsLoggedIn);

// 1 -> true 0 -> false
// "" -> False
// "string" -> true  "123" -> true



// ******************************************************************** Operations *************************************************************************

let value = 3;
let negValue = -value;
console.log(negValue); //-3

// console.log(2+2);  //4 (addition)
// console.log(2-2);  // 0 (substraction)
// console.log(2*2);  // 4 (multiplication)
// console.log(2/2);  // 1 (it means simple division of two number and ans is result)
// console.log(2%2);  // 0 (it means reminder)
// console.log(2**2); //4 (it's means 2 to the power 2)

let str1 = "suman"
let str2 = "chakraborty"

console.log(str1 + str2);

console.log(2 + 2); // 4 (this is a basic addition)

console.log(2 + "2"); // 22 (cz 1st 2 is a number but 2nd 2 is a string so js add a number and a string and give the output 22)
// This process is called String Concatenation.

console.log("2" + 2); // 22 (here is sm2sm like previousone, but small difference is js convert the 2nd digit into a string that's it)
// The important thing: It doesn't matter whether the string comes first or second.

console.log(2 + 2 + "2"); //42 (here is a small tricky part, js consider 1st 2 digits as a number and last number is a string for that 2+2 =4 and add 2 ass a string)

console.log("2" + 2 + 2); // 222 (here 1st 2 is string and last 2 digits are number but js convert last 2 numbers into string so every digits add like 3 strings)

/* 
just a small note: if 1st digit register as a string js will convert next every number as a string 
but this is not happend if 1st one is a number 
*/

// increment operator (++)

// this is called prefix
let a = 10;  // here a = 10
let b = ++a;  // here 1st increase 1, a=11 and b=11
console.log("a-"+a); // a=11
console.log(("b-"+b)); //b=11

// this is called postfix
let c = 10;   // here c = 10
let d = ++c;     // here 1st assign the value into d, then increse the value of c, d= 10, c = 11
console.log("c-"+c);// c=11
console.log(("d-"+d)); // d=10

// note: sm as decrement operator(--)

let num1 = 10;
let num2 = num1++;

console.log("sum of the number is:-" +(num1 + num2)); // ans: 21
