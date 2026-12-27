// Primitive Datatype
// String, Number, Boolean, Null, Undefined, Symbol, Bigint

const score = 100;
const scoreValue = 100.3;
const isLoggedIn = false;
const outsideTemp = null;
let userEmail;

const id = Symbol('123');
const anotherId = ('123');

console.log( id === anotherId );
const bigNumber = 23325558383784832n;


// Reference type (Non Primitive)
// Array, Object, Functions

const heros = ["shaktiman" "naagraj"];
let myobj = 
{ name: "sanskriti"
  age: "19"
}


const myfunction = function(){
    console.log("Hello World");

}
 
/* 

datatype            result (typeof)

bigInt              undefined

scoreValue          number

undefined           undeifned

null                object 

boolean             boolean

String              string 

myFunction          function     ( but called as objectfunction or functionobject)

Symbol like id       Symbol
*/
