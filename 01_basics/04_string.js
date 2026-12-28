const  name = "Suman";
const age = 24;

console.log(name + "Chakraborty" + age); //sumanChakraborty24  (this is call String Concatination)
console.log(name[0]);//S
console.log(name.__proto__);

console.log(`hello my name is ${name} and my age is ${age}`);



const myname = new String('Brishti');  // we can Declare string on that way
// here we store the string in a object

console.log(myname[0]);//B
console.log(myname.__proto__); //{}

console.log(myname.toUpperCase()); // BRISHTI  (convert full string into the upperCase)

console.log(myname.charAt(2)); //i (here we can find any character with their index no , we store all character in a array[0,1,2,....] but string save in object{} )

console.log(myname.indexOf('B')); //0 (here we can find the index no of the character in string)

console.log(myname.substring(0,4)); //Bris (here 1st index is starting and last is ending index but ending index is included)

console.log(myname.slice(-2,2));