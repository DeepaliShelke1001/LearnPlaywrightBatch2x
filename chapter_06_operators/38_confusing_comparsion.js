// Example 1: Number and String
console.log(5 == "5");   // true
console.log(5 === "5");  // false

// Example 2: Number and Boolean
console.log(1 == true);   // true
console.log(1 === true);  // false

// Example 3: Zero and False
console.log(0 == false);   // true
console.log(0 === false);  // false

// Example 4: Empty String and Zero
console.log("" == 0);   // true
console.log("" === 0);  // false

// Example 5: Null and Undefined
console.log(null == undefined);   // true
console.log(null === undefined);  // false

// Example 6: String comparison
console.log("Hello" == "Hello");   // true
console.log("Hello" === "Hello");  // true

// Example 7: Different strings
console.log("5" == "6");   // false
console.log("5" === "6");  // false

/*                       Comparison       	==	    ===
                            5 == "5"	    true	  false
                            0 == false	    true	  false
                            1 == true	    true	  false
                            "" == 0	        true	     false
                            null == undefined true	false
                            "10" == 10	      true	false
                            "Hi" == "Hi"	 true	true
                            5 == 10	       false	false                           */


// ---------- 10. Quick interview cheats ----------
// "" == 0           → true
// "" == "0"         → false
// 0 == "0"          → true
// null == undefined → true
// null == 0         → false   but   null >= 0 → true
// NaN == NaN        → false
// [] == ![]         → true   (![] → false → 0; [] → "" → 0)
console.log([] == ![]);   // true 

