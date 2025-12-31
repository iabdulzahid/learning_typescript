// Typescript
// apt install npm
// npm -i typescript -g 
// -g => install typescript globally
// tsc -version or -v
// tsc --init  // creates tsconfig.json
// or npx tsc --init
// tsc app.ts
// or tsc
// tsc --watch  // to watch changes live
// --------------------------------------
// Basic Types
// Primitive types: number, string, boolean
// Arrays
// Tuples
// Enums
// Any, Unknown, Void, Null, Undefined, Never
// declaring variable:
// var
// const
// let
var myNum = 10;
var myNum2 = 10; // type specified
var myStr = "str";
var myStr2 = "str"; // type specified
var myNum3 = 10;
var myNum4 = 10; // type specified
var myStr3 = "str";
var myStr4 = "str"; // type specified
// Arrays:
var arr = [1, 2, 3, 5, 6];
var arr2 = [1, 2, 3, 5, 6];
var arr3 = [1, 2, 3, 5, 6, "str"];
var arr4 = [1, 2, 3, 5, 6, { name: "str" }];
// Tuples:  // when specifying type to array, pair of key value
var arr5 = ["name", 43];
var arr6 = [20, "name"];
// Enumerations (Enums):
var UserRoles;
(function (UserRoles) {
    UserRoles["ADMIN"] = "admin";
    UserRoles["SUPER_ADMIN"] = "super_admin";
    UserRoles["DEVELOPER"] = "developer";
    UserRoles["GUEST"] = "guest";
})(UserRoles || (UserRoles = {}));
UserRoles.ADMIN;
// -----------------------------------------------------------
// Any:  // any ke sath typescript type checking off kar deta , u will not get any compile time error
var anyVar;
anyVar = 10;
anyVar = "test";
anyVar.toUpperCase; // we won't get any error when using
// --------------------------------------------------------
// Unknown:
var te;
te = 10;
te = "ds";
te.toUpperCase;
te = te + 1;
console.log(te);
// ---------------------------------------------------------
// Void
function testFunc() {
    console.log("hello from function testFunc()");
}
testFunc();
// ---------------------------------------------------------
// Null and Undefined
var nu;
var nullVar; // can be null or string
nullVar = null;
nullVar = "test string";
console.log(nullVar);
var un;
var undefVar; // can be undefined or number
// ---------------------------------------------------------
// Never
function errorFunc() {
    throw new Error("This is an error function");
}
// ---------------------------------------------------------
function abcd(a) {
    console.log("hello from function abcd()" + a);
    var sum = 0;
    a.forEach(function (element) {
        sum += element;
    });
    // for (let i = 0; i < a.length; i++) {
    //     if (typeof a[i] === "number"){
    //     //    sum = sum + a[i];
    //           sum += a[i];
    //     }
    // }
    return "Success " + sum;
}
var n = [4, 3, 4];
console.log(abcd(n));
