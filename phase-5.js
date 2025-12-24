// Phase-5
// **********
// Objects: ऑब्जेक्ट एक collection होता है जिसमें key-value pairs स्टोर होते हैं। key को property भी कहते हैं।
// रिएक्ट और नेक्स्ट.जेएस में ऑब्जेक्ट्स का इस्तेमाल हर जगह होता है –

// प्रॉप्स (props) ऑब्जेक्ट होते हैं
// स्टेट (state) ऑब्जेक्ट होता है
// API से आने वाला डेटा ज्यादातर ऑब्जेक्ट या ऑब्जेक्ट्स का ऐरे होता है

// इसलिए इसे अच्छे से समझना बहुत ज़रूरी है।

// // Create object:
// let person = {
//   name: "Abdussamad",
//   age: 50,
//   city: "Kathmandu",
//   isMarried: true,
//   hobbies: ["Cricket", "Reading", "Travel"],
// };
// console.log(person)

// // Access value:
// console.log(person["name"])
// console.log(person["age"])
// console.log(person["isMarried"])
// console.log(person["city"])
// console.log(person["hobbies"])

// // Change value or add new propety:
// person.age=52
// person.job="Software Engineer"
// console.log(person.job)
// console.log(person)

// // Delete Property:
// delete person.isMarried
// console.log(person)

// // डिस्ट्रक्टुरिंग (Destructuring):→ ES6, रिएक्ट में बहुत इस्तेमाल
// let student = {
//   name: "Abdussamad",
//   age: 50,
//   course: "B. Tech",
// };

// // Old technique:
// console.log(student.name);
// console.log(student.age);
// console.log(student.course);

// // Destructuring - New Technique:
// let { name, age, course } = student;
// console.log(name);
// console.log(age);
// console.log(course);

// // Destructuring - we can give new name:
// let { name:newName, age:newAge, course:newCourse } = student;
// console.log(newName);
// console.log(newAge);
// console.log(newCourse);

// // स्प्रेड ऑपरेटर ऑब्जेक्ट्स पर (...object)
// // रिएक्ट में स्टेट अपडेट करने के लिए बहुत ज़रूरी (इम्म्यूटेबिलिटी के लिए)
// let oldPerson = { name: "Abdussamad", age: 25 };

// let updatedPerson = { ...oldPerson, age: 26, city: "Kathmandu" };

// console.log(oldPerson);     // {name: "Abdussamad", age: 25} → No change in original
// console.log(updatedPerson); // {name: "Abdussamad", age: 26, city: "Kathmandu"}

// // Nested Object (Object under Object):
// let user = {
//   id: 101,
//   profile: {
//     firstName: "Md",
//     lastName: "Abdussamad",
//     address: {
//       city: "Kathmandu",
//       pin: 226001
//     }
//   }
// };
// console.log(user.id) // 101
// console.log(user.profile.firstName) // Md
// console.log(user.profile.lastName) // Abdussamad
// console.log(user.profile.address.city); // Kathmandu
// console.log(user.profile.address.pin); // 226001
// // -----------------------

// // Pactice 1: एक ऑब्जेक्ट car बनाएं जिसमें प्रॉपर्टीज़ हों:
// // brand: "Toyota", model: "Camry", year: 2023, colors: ["सिल्वर", "ब्लैक"]
// // फिर console.log से model और colors का पहला कलर प्रिंट करें।
// let car = {
//   brand: "Toyota",
//   model: "Camry",
//   year: 2023,
//   colors: ["Silver", "Black"],
// };
// console.log(car.model);
// console.log(car.colors[0]);

// // Practice 2: ऊपर वाले car ऑब्जेक्ट में नई प्रॉपर्टी price: 3500000 जोड़ें और year को 2024 करें।
// let updatedCar = { ...car, price: 3500000, year: 2025 };
// console.log(updatedCar);

// Practice 3: एक ऑब्जेक्ट book बनाएं और उससे डिस्ट्रक्टुरिंग करके title और author वैरिएबल्स में निकालें।
let book = {
  title: "How to win and influence people",
  author: "Md. Abdussamad",
};
let { title, author } = book;
console.log(title)
console.log(author)

// Practice 4: स्प्रेड ऑपरेटर से एक ऑब्जेक्ट की कॉपी बनाएं और उसमें एक नई प्रॉपर्टी जोड़कर नया ऑब्जेक्ट बनाएं (ओरिजिनल नहीं बदलना चाहिए)।
let updatedBook={...book, author:"Najnin Parvin", year:2025}
console.log(updatedBook)
console.log(book)
// -----------------------
