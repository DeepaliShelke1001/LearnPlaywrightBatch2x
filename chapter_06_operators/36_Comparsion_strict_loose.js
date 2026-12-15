// number == string
console.log(42 == "42"); // true (loose comparison)
console.log(42 === "42"); // false (strict comparison)
console.log(42 == "45"); // false (value different)


console.log(5 === 5); // true
console.log(5 === "5"); // false (data type different)

console.log(5 == 5); // true
console.log(5 == "5"); // true (loose comparison)

console.log(0 == ""); // true (0 is converted to false, then compared)
console.log(0 === ""); // false (data type different)   


console.log(true == 1); // true (true is converted to 1, then compared)
console.log(true === 1); // false (data type different) 
console.log(false == 0);// true (false is converted to 0, then compared)
console.log(false === 0);// false (data type different) 
console.log(true == "1");// true (true is converted to 1, then compared)
console.log(true === "1");// false (data type different)
console.log(true == 2);// false (true is converted to 1, then compared) 


console.log(5 != "5"); // false , 5 = int, "5" string, both of them are not equal? - lose couple
console.log(5 !== "5"); // true ( value, dataType)
//console.log(5 !=== "5"); This doesn't excit


// === Strict check we will check for both the datatype and value
// == Lose check we will check either value or data type.