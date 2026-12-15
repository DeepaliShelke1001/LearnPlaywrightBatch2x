console.log(0 == ""); // true
console.log(0 == "0"); // true  
console.log("" == "0");  // false (transitivity broken!)
/* Because both values are strings, JavaScript compares their actual string contents.
- "" is an empty string.
- "0" is a string containing the character zero.
- They are not equal, so the result is false. */


console.log(0 == false); // true (0 is converted to false, then compared)
console.log(null == 0); // false (null is only loosely equal to undefined, not to any other value)
console.log(null == undefined); // true (null and undefined are loosely equal)
console.log(null === undefined); // false (strict comparison shows they are different types)
