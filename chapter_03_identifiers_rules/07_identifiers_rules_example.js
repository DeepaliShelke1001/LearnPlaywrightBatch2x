
// =======================================
// JAVASCRIPT IDENTIFIER RULES
// =======================================

// RULE 1: Identifier must begin with a letter (a-z, A-Z)
let firstName = "Deepali";
let LastName = "Shelke";

console.log("First Name:", firstName);
console.log("Last Name:", LastName);


// RULE 2: Identifier can begin with underscore (_)
let _age = 25;
let _salary = 50000;

console.log("Age:", _age);
console.log("Salary:", _salary);


// RULE 3: Identifier can begin with dollar sign ($)
let $price = 1000;
let $amount = 2000;

console.log("Price:", $price);
console.log("Amount:", $amount);


// RULE 4: Digits are allowed after the first character
let employee1 = "Amit";
let employee2 = "Priya";
let marks10 = 90;

console.log("Employee 1:", employee1);
console.log("Employee 2:", employee2);
console.log("Marks:", marks10);


// RULE 5: Identifier cannot start with a digit

// let 1name = "Deepali"; // SyntaxError
// let 123abc = 100;    // SyntaxError

let name1 = "Deepali";  // Valid
let abc123 = 100;     // Valid

console.log("Name:", name1);
console.log("Value:", abc123);


// RULE 6: Reserved keywords cannot be identifiers

// let let = 10;       // SyntaxError
// let class = "Java"; // SyntaxError
// let return = 20;    // SyntaxError
// let function = 30;  // SyntaxError

let myClass = "JavaScript";
let returnValue = 20;

console.log("Class:", myClass);
console.log("Return Value:", returnValue);


// RULE 7: JavaScript identifiers are case-sensitive

let employee = "Deepali";
let Employee = "Amit";
let EMPLOYEE = "Priya";

console.log("employee:", employee);
console.log("Employee:", Employee);
console.log("EMPLOYEE:", EMPLOYEE);


// RULE 8: Unicode letters are allowed

let café = "Coffee";

console.log("Cafe:", café);


// RULE 9: Unicode escape sequences are allowed

/* \u006e → Represents the letter n.
ame → Remaining characters.
"JavaScript" → Value assigned to the variable. */

let \u006eame = "JavaScript";

console.log("Unicode Name:", \u006eame);


// RULE 10: Spaces are not allowed

// let first name = "Deepali"; // SyntaxError

let first_name = "Deepali"; // Valid
let firstNameNew = "Amit"; // Valid

console.log("First Name:", first_name);
console.log("New Name:", firstNameNew);


// RULE 11: Hyphens are not allowed

// let first-name = "Deepali"; // SyntaxError

let first_name1 = "Deepali"; // Valid

console.log("Name:", first_name1);


// RULE 12: Special characters are not allowed
// Except underscore (_) and dollar sign ($)

// let @name = "Deepali"; // SyntaxError
// let #age = 25;       // SyntaxError
// let %salary = 5000;  // SyntaxError

let _name = "Deepali";
let $age = 25;

console.log("Name:", _name);
console.log("Age:", $age);
