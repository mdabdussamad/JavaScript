// // Phase-7
// // **********
// // Promises, Async/Await and Fetch API
// // आजकल की वेब ऐप्स में बहुत सारा काम एसिंक्रोनस (asynchronous) होता है – जैसे सर्वर से डेटा लाना, इमेज लोड करना आदि। ये काम तुरंत नहीं होता, इसलिए हमें Promises और Async/Await की जरूरत पड़ती है।
// // Promise क्या है?
// // Promise एक ऑब्जेक्ट होता है जो बताता है कि कोई काम भविष्य में पूरा होगा (या फेल हो जाएगा)। तीन स्टेट्स होती हैं:

// // Pending (चल रहा है)
// // Fulfilled (सक्सेस)
// // Rejected (फेल)

// let myPromise = new Promise((resolve, reject) => {
//   let success = true; // Suppose it has come from server
//   if (success) {
//     resolve("Data got successfull!"); // success
//   } else {
//     reject("Somthing is wrong"); // Fail
//   }
// });
// myPromise
//   .then((message) => {
//     console.log(message); // Data came successfull!
//   })
//   .catch((error) => {
//     console.log(error);
//   });
// // -----------------------

// // This is very Important concept:
// // Async/Await – Promise को आसान बनाने का तरीका (रिएक्ट में 99% इसी का इस्तेमाल)
// async function getData(){
//     try {
//         let response = await myPromise // यहां रुकता है जब तक प्रॉमिस पूरा न हो
//         console.log(response)
//     } catch (error) {
//         console.log("error:", error)
//     }
// }
// getData()
// // -----------------------

// // Fetch API – इंटरनेट से डेटा लाना:
// // Fetch ब्राउजर का बिल्ट-इन फंक्शन है जो API से डेटा लाता है। ये एक Promise रिटर्न करता है।
// // उदाहरण (एक फ्री पब्लिक API यूज करके):
// async function fetchUsers(){
//     try {
//         let response = await fetch("https://jsonplaceholder.typicode.com/users")

//         if (!response.ok) {
//             throw new Error("Network error")
//         }

//         let data = await response.json()  //conver in json
//         console.log(data)  // display user list
//         // Only print name
//         data.forEach(user=>console.log(user.name))
//     } catch (error) {
//         console.log("error:", error)
//     }
// }
// fetchUsers()
// // -----------------------

// // Practice 1:एक Promise बनाएं जो 2 सेकंड बाद resolve हो "टाइम पूरा हुआ!" के साथ। फिर async/await यूज करके उसे हैंडल करें।
// (संकेत: setTimeout यूज करें)
// // Create Promise
// function timerPromise() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Time is over");
//     }, 2000);
//   });
// }
// // Handle with Async/await
// async function handleTimer(){
//     console.log("It is started... wait for 2 second")
//     const result = await timerPromise()
//     console.log(result)
// }
// handleTimer()
// // -----------------------

// // Practice 3: एक async फंक्शन बनाएं getPosts जो इस API से डेटा ले:
// // https://jsonplaceholder.typicode.com/posts
// // और सिर्फ पहले 5 पोस्ट्स के title प्रिंट करे।
// // (संकेत: data.slice(0, 5).forEach(...))

// async function getPosts(){
//     try {
//        let response = await fetch("https://jsonplaceholder.typicode.com/posts") 
//        if (!response.ok){
//         throw new Error("Network error")
//        }
//        let data=await response.json()
//        data.slice(0,5).forEach(post=>console.log(post))  // we can write anything at the place of postlike i or index
//     } catch (error) {
//         console.log("error:", error)
//     }
// }
// getPosts()
// // -----------------------