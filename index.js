// Phase-1
// **********
// // Variables:
// let Name = "Rahul";
// const age = 25;
// let isStudent = true;
// console.log(Name);
// // -----------------------

// // Type of variable:
// let score = 100;          // Number
// let greeting = "Namaste";  // String
// let isActive = false;     // Boolean
// let user = null;          // Null

// console.log(typeof score); // Output: number
// console.log(typeof greeting); // Output: String
// console.log(typeof isActive); // Output: Boolean
// console.log(typeof user); // Output: Null
// // -----------------------------------------

// // Operators:
// let a = 10;
// let b = 5;
// console.log(a + b);  // 15
// console.log(a > b);  // true
// console.log(a === "10");  // false
// // -----------------------------------------------

// // Practice 1:
// let city = "Delhi";
// console.log(city);
// // -----------------------------------------------

// // Practice 2, 3:
// let a = 20;
// let b = 10;
// const result = a+b;
// console.log(result)
// console.log(a>b)
// // -----------------------------------------------

// Phase-2
// **********

// //Control Structures & Loops (if, else if, else):
// let marks = 95;

// if (marks >= 90) {
//   console.log("A+ Grade");
// } else if (marks >= 80) {
//   console.log("A Grade");
// } else if (marks >= 70) {
//   console.log("B Grade");
// } else {
//   console.log("Aur mehnat karen");
// }
// //-----------------------------

// // Ternary Operator:
// let isLoggedIn=true
// let message=isLoggedIn?"You are logged in":"Try again to enter correct"
// console.log(message)
// // -----------------------------------------------// Ternary Operator:

// let isLoggedIn=false
// let message=isLoggedIn?"You are logged in":"Try again to enter correct"
// console.log(message)
// // -----------------------------------------------

// // Switch Statement:
// let day = 7;
// let dayname;
// switch (day) {
//   case 1:
//     dayname = "sunday";
//     break;
//   case 2:
//     dayname = "monday";
//     break;
//   case 3:
//     dayname = "tuesday";
//     break;
//   case 4:
//     dayname = "wensday";
//     break;
//   case 5:
//     dayname = "thursday";
//     break;
//   case 6:
//     dayname = "friday";
//     break;
//   case 7:
//     dayname = "saturday";
//     break;
// }
// console.log(dayname);
// // -----------------------------------------------

// // For Loop:
// for (i = 0; i < 5; i++) {
//   console.log("Number:", i);
// }
// // -----------------------------------------------

// // While Loop:
// let count=0
// while (count < 5) {
//   console.log("Count:", count);
//   count++
// }
// // -----------------------------------------------

// // For...of loop:
// let fruits=["Apple","Mango","Banana","Grape","Orange"]
// let fruit
// for(fruit of fruits){
//     console.log(fruit)
// }
// // -----------------------------------------------

// // For...of loop:
// let fruits=["Apple","Mango","Banana","Grape","Orange"]
// for(let fruit of fruits){
//     console.log(fruit)
// }
// // -----------------------------------------------

// // For...of loop:
// let fruits=["Apple","Mango","Banana","Grape","Orange"], fruit
// for(fruit of fruits){
//     console.log(fruit)
// }
// // -----------------------------------------------

// // Practice 1:
// let temperature = 24;
// if (temperature > 35) {
//   console.log("Very Hot");
// } else if (temperature >= 25 && temperature <= 35) {
//   console.log("Climate is very Nice");
// } else
// console.log("Very cold");
// // -----------------------------------------------

// // Practice 2:
// let num=24;
// let message=num%2===0?"Number is Even":"Number is Odd";
// console.log(message);
// // -----------------------------------------------

// // Practice 3:
// for(i=1;i<=10;i++){
//     console.log(i)
// }
// // -----------------------------------------------

// // Practice 4:
// let khanas=["Rice","Bread","Nuddles","Pizza"]
// for(let khana of khanas){
//     console.log(khana)
// }
// // -----------------------------------------------

// Phase-3
// **********

// // Function Declaration
// function greet(){
//     console.log("Hello, How are you")
// }
// greet()
// greet()
// // -----------------------------------------------

// // Function with parameters
// function greetPerson(name){
//     // console.log("Hello, " + name + " How are you")
//     console.log(`Hello,  ${name}  How are you`)
// }
// greetPerson("Rahul")
// greetPerson("Priya")
// //-----------------------------------------------

// // Function with return statments
// function multiply(x,y){
//     return x*y
// }
// let result=multiply(7,8)
// console.log(result)
// console.log(multiply(4,5))
// // -----------------------------------------------

// // Arrow Functions ⇒ ES6
// const greet=(name)=>{
//     return "Hi " + name + "!"
// }
// console.log(greet("Ankit"))
// // ----------------------------------------------

// // Arrow Functions ⇒ ES6
// const add=(a,b)=>a+b
// console.log(add(8,9))

// const subtract=(a,b)=>a-b
// console.log(subtract(20,11))

// const multiply=(a,b)=>a*b
// console.log(multiply(5,4))

// const divide=(a,b)=>a/b
// console.log(divide(100,20))

// const squire=(x)=>x*x
// console.log(squire(5))
// // -----------------------------------------------

// // Default Parameters
// const welcome=(name="Mehman")=>{
//     console.log("You are welcome " + name + "!" )
// }
// welcome("Abdussamad")
// welcome()
// // -----------------------------

// // Simple component in react as jsx detail we will learn latter
// const MyComponent = () => {
//   return <h1>Hellow World!</h1>;
// };
// // -----------------------------

// // Parctice 1:
// function sayHello(name="Dost"){
//     // console.log("Hello " + name + " Jee")
//     console.log(`Hello ${name} Jee`)
// }
// sayHello("Samad")
// sayHello()
// // -----------------------------

// // Parctice 1 in arrow function:
// const sayHello=(name="Dost")=>{
//     // console.log("Hello " + name + " Jee")
//     console.log(`Hello ${name} Jee`)
// }
// sayHello("Samad")
// sayHello()
// // -----------------------------

// // Parctice 2:
// const isEven = (num) => num % 2 === 0;
// console.log(isEven(4));
// console.log(isEven(5));
// // -----------------------------

// Parctice 2:
// const calculateArea = (length, width) => {     
//     return length*width
// };
// console.log(calculateArea(4, 5)); 
// // -----------------------------

// // Parctice 3:
// const getFullName=(firstName, lastName)=>{
//     // return ("Fullname: " + firstName + " " + lastName )
//     return (`Fullname: ${firstName} ${lastName}` )
// }
// console.log(getFullName("Ram", "Kumar"))
// // -----------------------------
