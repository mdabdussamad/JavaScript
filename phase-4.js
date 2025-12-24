// Phase-4
// **********
// // Arrays:
// let fruits=["Apple", "Banana", "Grape", "Mango"]
// console.log(fruits)
// console.log(fruits[0])
// console.log(fruits[1])
// console.log(fruits[2])
// console.log(fruits[3])

// let mixed = ["Samad", 25, true, null];
// console.log(mixed)
// // -----------------------

// Change in array (Mutable)

// // push():- आखिर में जोड़ना
// // Item add at the END
// let colors=["Red","Blue","Greeen"]
// colors.push("Yellow")
// console.log(colors)

// // unshift():- शुरू में जोड़ना
// // Item add at the START
// let colors=["Red","Blue","Greeen"]
// colors.unshift("Yellow")
// console.log(colors)

// // pop():- आखिर से हटाना
// // Item Remove from the END
// let colors=["Red","Blue","Greeen"]
// colors.pop()
// console.log(colors)
// // -----------------------

// // shift():- शुरू से हटाना
// // Item Remove from the START
// let colors = ["Red", "Blue", "Greeen"];
// colors.shift();
// console.log(colors);
// // -----------------------

// // Important Array Method which is used in React js:
// // 1. map():- हर आइटम पर कुछ करके नया ऐरे बनाता है (रिएक्ट में लिस्ट रेंडर करने के लिए नंबर 1 मेथड)
// let numbers = [1, 2, 3, 4, 5];
// let doubled = numbers.map((num) => num * 2);
// console.log(doubled);
// // -----------------------

// // Conver name into Upper case:
// let names=["abussamad","noman","arif","ayan"]
// let upperNames=names.map((name)=>name.toUpperCase())
// console.log(upperNames)
// // -----------------------

// // 2. filter():-कंडीशन पूरी करने वाले आइटम्स का नया ऐरे
// let scores=[45,78,33,89,56]
// let passed=scores.filter((score)=>score>=50)
// console.log(passed)
// // -----------------------

// // 2. find():- पहला मैचिंग आइटम रिटर्न करता है
// let users = ["Ankit", "Priya", "Rahul"];
// let found = users.find((user) => user === "Priya");
// console.log(found);
// // -----------------------

// // 3. includes():- चेक करता है कि आइटम है या नहीं
// It checks the item is persent or not and give result in Boolean as true and false
// let fruits = ["Apple", "Banana"];
// console.log(fruits.includes("Apple"));
// console.log(fruits.includes("Mango"));
// // -----------------------

// // 4. slice():- Array का हिस्सा कॉपी करता है (ऑरिजिनल नहीं बदलता)
// // The slice() method in JavaScript uses start and end parameters to define the portion of an array to extract into a new array. The start index is inclusive (includes the element at that position), while end is exclusive (stops before that position).

// let animals = ["Cat", "Dog", "Lion", "Elephant"];
// let some = animals.slice(1, 3);
// console.log(some);
// // -----------------------

// // splice() → ऐरे से हटाता/जोड़ता है (ऑरिजिनल बदल जाता है)
// // array.splice(start, deleteCount, item1, item2, ..., itemN)
// // start: Required index where changes begin (0-based; negative counts from end).
// // deleteCount: Optional number of elements to remove from start (0 adds without removing).
// // item1, ...: Optional elements to insert at start position.​
// // Parameter Details
// // start: Defaults to 0 if omitted; clamped to array bounds.
// // deleteCount: If omitted or ≥ remaining elements, removes to end; 0 inserts without deletion.
// // Insertions shift existing elements right; returns removed items even if none.
// let nums = [10, 20, 30, 40];
// nums.splice(1, 2, "New"); // इंडेक्स 1 से 2 आइटम हटाओ और "नया" डालो
// console.log(nums); // [10, "New", 40]
// // -----------------------

// let numbers = [1, 2, 3, 4, 5, 6, 7];
// numbers.splice(2, 3, "newItem");
// console.log(numbers);
// // Output: [ 1, 2, 'newItem', 6, 7 ]
// // -----------------------

// // (...):- स्प्रेड ऑपरेटर (...) ऐरे कॉपी या मर्ज करने के लिए (रिएक्ट में स्टेट अपडेट के लिए जरूरी)
// let arr1 = [1, 2];
// let arr2 = [3, 4];
// let combined = [...arr1, ...arr2];
// console.log(combined); // [1, 2, 3, 4]

// // कॉपी बनाना
// let copy=[...arr1]
// copy.push(5)
// console.log(copy)
// console.log(arr1) // [1, 2] (ऑरिजिनल नहीं बदला)
// // -----------------------

// // Practice 1: एक array, cities बनाएं जिसमें 6 Nepali शहरों के नाम हों। फिर console.log से तीसरा शहर प्रिंट करें और लेंथ प्रिंट करें।

// let cities = [
//   "Birgunj",
//   "Pokhra",
//   "Butwal",
//   "Biratnagar",
//   "Bharatpur",
//   "Kathmandu",
// ];
// console.log(cities[2]);
// console.log(cities.length);
// // -----------------------

// // Practice 2: ऊपर वाले cities ऐरे में .push() से एक नया शहर जोड़ें और .pop() से आखिरी हटाएं।

// console.log(cities.push("Jeetpur"));
// console.log(cities);
// console.log(cities.pop());
// console.log(cities);
// // -----------------------

// // Practice 3: एक numbers का array [10, 20, 30, 40, 50] बनाएं:
// // . map से हर नंबर को 10 से गुणा करके नया array बनाएं।
// // . filter से सिर्फ 300 से बड़े नंबर्स फिल्टर करें।

// let numbers = [10, 20, 30, 40, 50];
// let multiplyedNumbers = numbers.map((number) => number * 10);
// console.log(multiplyedNumbers);
// let filteredNumbers = multiplyedNumbers.filter(
//   (multiplyedNumber) => multiplyedNumber >= 300
// );
// console.log(filteredNumbers);
// // -----------------------

// // Practice 4: स्प्रेड ऑपरेटर से दो ऐरे मर्ज करें, जैसे englishMonths = ["जनवरी", "फरवरी"] और more = ["मार्च", "अप्रैल"]।

// let englishMonths=["January", "February"]
// let more=["March", "April"]
// let remain=["May", "June", "July", "August", "September", "October", "November", "December"]
// let months=[...englishMonths, ...more, ...remain]
// console.log(months)
// // -----------------------