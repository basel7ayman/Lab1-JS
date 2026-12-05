// console.log(typeof "42"); //! string
// console.log(typeof 42); //! number
// console.log(typeof null); //! null
// console.log(typeof undefined); //! undefined
// console.log(typeof []); //! object
// console.log("7" + 3); //! 11
// console.log("7" - 3); //! 4
// console.log("7" * "3"); //! 21
// console.log(true + 1); //! 2
// console.log(10 / "2"); //! 5
// console.log("hello" * 2); //! NaN
// console.log(5 == "5"); //! true
// console.log(5 === "5"); //! false

let fName = "Basel";
let lName = "Elsaadi";
let age = 24;
let city = "Giza";
let isStudent = true;

// console.log(
//   `My name is ${fName + " " + lName}, I'm ${age} old, I live in ${city}, and student status: ${isStudent}.`,
// );

const raw = "   javaScript is AWESOME    ";

// console.log(raw.trim().toLowerCase());
// console.log(raw.trim().toUpperCase());
// console.log(raw.trim().length);
// console.log(raw.trim().toLowerCase().includes("is"));
// console.log(raw.trim().toLowerCase().replace("javascript" , "Javascript"));
// console.log(
//   raw.trim().charAt(0).toUpperCase() + raw.trim().slice(1).toLowerCase(),
// );

let C = 25;
let F = (C * 9) / 5 + 32;
let K = C + 273.15;

// console.log(`${C}°C = ${F.toFixed(1)}°F = ${K.toFixed(1)}°K`);

const price = "10";
const quantity = "20";
const total = parseInt(price) + parseInt(quantity);
// console.log(`Total: ${total}`);

/*
?0  //! falsy
?"0" //! truthy
?"" //! falsy
?" " //! truthy
?[] //! truthy
?{} //! truthy
?null //! falsy
?undefined //! falsy
?NaN //! falsy
?-1 //! truthy
?"false" //! truthy
?0n //! falsy
*/

function secondsToTime(x) {
  let seconds = Math.floor(x % 60).toString();
  let minutes = Math.floor((x / 60) % 60).toString();
  let hours = Math.floor(x / 60 / 60).toString();
  console.log(
    `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}:${seconds.padStart(2, "0")}`,
  );
}
// secondsToTime(86);
// secondsToTime(18236);
// secondsToTime(86399);
// secondsToTime(59);

function swapWithTemp(a, b) {
  let tmp;
  tmp = a;
  a = b;
  b = tmp;
  console.log(`a = ${a}, b = ${b}`);
}
// swapWithTemp(5, 10);

function swapWithArithmetic(a, b) {
  a = a + b;
  b = a - b;
  a = a - b;
  console.log(`a = ${a}, b = ${b}`);
}

// swapWithArithmetic(5, 10);

function swapInOneLine(a, b) {
  [a, b] = [b, a];
  console.log(`a = ${a}, b = ${b}`);
}
// swapInOneLine(5, 10);
