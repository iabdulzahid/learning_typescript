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

var myNum = 10
var myNum2: number = 10 // type specified

var myStr = "str"
var myStr2: string = "str" // type specified

let myNum3 = 10
let myNum4: number = 10 // type specified

let myStr3 = "str"
let myStr4: string = "str" // type specified

// Arrays:

let arr = [1,2,3,5,6]
let arr2:number[] = [1,2,3,5,6]
let arr3 = [1,2,3,5,6, "str"]
let arr4 = [1,2,3,5,6,{ name:"str"}]




// Tuples:  // when specifying type to array, pair of key value

let arr5: [string,number] = ["name", 43]

let arr6: [number, string] = [20, "name"]


// Enumerations (Enums):

enum UserRoles {

ADMIN = "admin",
SUPER_ADMIN = "super_admin",
DEVELOPER = "developer",
GUEST = "guest"

}


UserRoles.ADMIN

// -----------------------------------------------------------

// Any:  // any ke sath typescript type checking off kar deta , u will not get any compile time error

let anyVar;
anyVar = 10
anyVar = "test"

anyVar.toUpperCase // we won't get any error when using

// --------------------------------------------------------

// Unknown:

var te;
te = 10
te = "ds"
te.toUpperCase
te = te + 1
console.log(te)

// ---------------------------------------------------------
// Void

function testFunc(): void{
	console.log("hello from function testFunc()")
}

testFunc()


// ---------------------------------------------------------
// Null and Undefined

let nu: null;
let nullVar: null | string; // can be null or string

nullVar = null
nullVar = "test string"

console.log(nullVar)


let un: undefined;
let undefVar: undefined | number; // can be undefined or number


// ---------------------------------------------------------
// Never

function errorFunc(): never{
    throw new Error("This is an error function")
}


// ---------------------------------------------------------

function abcd(a: number[]): string{
	console.log("hello from function abcd()"+ a)
    var sum = 0;
    a.forEach(element => {
        sum += element;
    });
    // for (let i = 0; i < a.length; i++) {
    //     if (typeof a[i] === "number"){
    //     //    sum = sum + a[i];
    //           sum += a[i];
    //     }
    // }
    return "Success "+ sum;
}
let n = [4,3,4]
console.log(abcd(n))



