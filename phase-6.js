// // Phase-6
// // **********
// // ES6+ के महत्वपूर्ण फीचर्स (Modern JavaScript Features):
// // ये फीचर्स ES6 (2015) और उसके बाद के हैं। रिएक्ट और नेक्स्ट.जेएस में लगभग 95% कोड इन्हीं फीचर्स का इस्तेमाल करता है। इन्हें अच्छे से समझ लें तो रिएक्ट सीखना बहुत आसान हो जाएगा।
// // Template Literals (``): स्ट्रिंग्स को आसानी से जोड़ने का नया तरीका। बैकटिक्स `` में लिखते हैं और ${} से वैरिएबल डालते हैं।
// let name="Abdussamad"
// let age=50

// let message=`My name is ${name} and my age is ${age} years.`
// console.log(message)

// let poem=`
// Dil ha ki manta nahi,
// Bar-bar tutta hai,
// Phir bhi jut jata hai.
// `
// console.log(poem)
// // -----------------------

// // Enhanced Object Literals (शॉर्टहैंड प्रॉपर्टीज़)
// let name="Md. Abdussamad"
// let age=50

// let person = {
//     name, // पहले name: name लिखना पड़ता था
//     age,
//     greet(){  // पहले greet: function() {}
//         console.log(`Hi, I am ${person.name}`)
//         console.log(`I am ${person.age} years old`)

//         console.log(`Hi, I am ${this.name}`)
//         console.log(`I am ${this.age} years old`)
//     }
// }
// person.greet()
// // -----------------------

// // Rest और Spread ऑपरेटर (...)
// // Spread (कॉपी या मर्ज):
// let arr1 = [1, 2, 3];
// let arr2 = [...arr1, 4, 5];
// console.log(arr2);

// let obj1 = { a: 1, b: 2 };
// let obj2 = { ...obj1, c: 3 };
// console.log(obj2);
// // -----------------------

// // Rest (बाकी वैल्यूज को इकट्ठा करना):
// // The reduce() method processes an array to produce a single value by applying a callback function cumulatively to each element, starting from an initial value. In numbers.reduce((total, num) => total + num, 0), it sums all numbers by accumulating a running total.​

// // Callback Parameters
// // total: Accumulator (holds running result; starts as 0).

// // num: Current array element being processed.
// // The arrow function total + num adds each element to the accumulator and returns the new total.

// function sum(...numbers) { // जितने भी आर्गुमेंट्स आएं, सब numbers ऐरे में
//   return numbers.reduce((total, num) => total + num, 0);
// }
// console.log(sum(1,2,3,4,5))
// console.log(sum(10,20,30,40,50))
// // -----------------------

// // डिस्ट्रक्टुरिंग में भी
// let { name, age, ...other } = {
//   name: "Abdussamad",
//   age: 50,
//   city: "Kathmandu",
//   job: "Teacher",
// };
// console.log(other)
// // Or
// let { username, email, ...rest } = {
//   username: "Abdussamad",
//   email: "mdabdussamad33@gmail.com",
//   city: "Kathmandu",
//   job: "Software Engineer",
// };
// console.log(rest)
// // -----------------------

// // Optional Chaining (?.) और Nullish Coalescing (??)
// let user = {
//   profile: {
//     address: {
//       city: "Kathmandu"
//     }
//   }
// };

// console.log(user.profile?.address?.city);     // Kathmandu
// console.log(user.profile?.contact?.phone);    // undefined error will come

// // Nullish Coalescing – सिर्फ null या undefined हो तभी डिफॉल्ट वैल्यू देता है (0 या "" नहीं)
// let username = null;
// let displayName = username ?? "गेस्ट";
// console.log(displayName); // गेस्ट

// let score = 0;
// let finalScore = score ?? 100; // ?? नहीं, क्योंकि 0 nullish नहीं है 0 ek value hai
// console.log(finalScore); // 0
// // -----------------------

// // Modules (import/export) – बहुत जरूरी नेक्स्ट.जेएस के लिए
// // (ब्राउजर में या Node.js में काम करता है, कंसोल में नहीं)
// // math.js फाइल में
// export const add = (a, b) => a + b;
// export const PI = 3.14;

// // main.js में
// import { add, PI } from './math.js';

// console.log(add(5, 3)); // 8
// // -----------------------

// // Practice 1: टेम्प्लेट लिटरल्स इस्तेमाल करके एक स्ट्रिंग बनाएं:
// // आज का दिन ${new Date().getDate()} है और मौसम बहुत अच्छा है।
// const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// console.log(`Today is ${days[new Date().getDay()]}`);
// // "Today is Friday"
// console.log(`Today is ${new Date().getDate()} and climate is very nice`)

// console.log(`Date: ${new Date().getDate()}/${new Date().getMonth()+1}/${new Date().getFullYear()}, ${days[new Date().getDay()]}`);
// // -----------------------

// // Practice 2: एक फंक्शन createPerson(name, age, city) बनाएं जो रिटर्न करे एक ऑब्जेक्ट (शॉर्टहैंड प्रॉपर्टीज़ यूज करें)।

// let name="Md. Abdussamad"
// let age=50
// let city="Kathmandu"

// let createPerson={
//     name,
//     age,
//     city,
//     greet(){
//         console.log(`Hi, I am ${this.name} ${age} years old from ${city}`)
//     }
// }
// createPerson.greet()
// // -----------------------

// // Practice 3: Rest पैरामीटर्स यूज करके एक फंक्शन multiplyAll(multiplier, ...nums) बनाएं जो सभी nums को multiplier से गुणा करके ऐरे रिटर्न करे।

// function multiplyAll(multiplier, ...nums) {
//   return nums.map(num => multiplier * num);
// }
// console.log(multiplyAll(10, 1, 2, 3, 4, 5));
// // -----------------------

// // Practice 4: एक नेस्टेड ऑब्जेक्ट बनाएं और optional chaining यूज करके गहराई वाली प्रॉपर्टी एक्सेस करें (जो नहीं भी हो सकती है)।
// let account={
//    profile:{
//     address:{
//         city:"Kathmandu"
//     }
//    }
// }
// console.log(account?.profile?.address?.city)
// console.log(account?.profile?.address?.phone)
// // -----------------------

