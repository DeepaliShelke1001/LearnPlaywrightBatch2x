//
// Calling function inside the loop
console.log("Hello");

function add(a, b) {
    return a + b;
}
let result;
for (let i = 0; i < 1000; i++) {
    result = add(i, i + 1);
}
console.log("After 1000 calls:", result);

/* Output
Hello
After 1000 calls: 1999 */



//Calling function outside the loop

console.log("Hello");

function add(a, b) {
    return a + b;
}

// Calling function outside the loop
let result1 = add(10, 20);

console.log("Addition result:", result1);
/* 
Output
Hello
Addition result: 30 */