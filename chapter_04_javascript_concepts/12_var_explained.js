var a = 10;// Global SCOPE
console.log(a);


// var is function scoped

function printHello() {
    console.log("Hello TheTestingAcademy!");
    var a = 20; // Local Scope
    console.log(a);
    if (true) {
        var a = 30;
        console.log(a); // 30
    }

}

printHello();

var a = 50;

// var == trump, flipper, dual faced, no trust worthy

// Output
// 10
// Hello TheTestingAcademy!
// 20
// 30