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



