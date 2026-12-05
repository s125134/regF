let student = {
  name: "Aaliya Ahmed",
  roll: "CSE2026",
  sem: 3
};

console.log(student);
student.sem = student.sem + 1; 
console.log(student);
let a = 10;
let b=20;
function swap(){
    let t = b;
    b = a;
    a =t; }
swap();
console.log(a ,b);
const shop = "TrendStack";
let cartCount = 0;
cartCount++;
console.log(shop,"Cart Count: ", cartCount);
cartCount++;
console.log(shop,"Cart Count: ", cartCount);
cartCount++;
console.log(shop,"Cart Count:", cartCount);
let x = 5;
//let x = 10; error id 'x' has been declared
//console.log(count); error : undefined  
var count = 42;
console.log(num); //ReferenceError: Cannot access 'num' before initialization
let num = 10;
const arr = [1];
arr.push(2); 
console.log(arr); 
let aa ;
console.log(aa);
console.log(typeof aa);

const n1 = "Tablet";
let stock = true; 
let couponCode ;
console.log(typeof n1);
console.log(typeof stock);
console.log(typeof couponCode);

const numx = 7;
const isEven = numx % 2 === 0; 
console.log(`${numx} is even : ${isEven}`);


const username = prompt("Enter username:");
const password = prompt("Enter password:");
const greeting = "Welcome";

if (username === "Admin" && password === 1234) {
  console.log(greeting);
} else {
  console.log("Access denied");
}
