// function showDateTime() {
//   document.write(new Date());
// }
// showDateTime();
// function greetUser(firstName, lastName) {
//   document.write("Hello " + firstName + " " + lastName);
// }
// greetUser("Sara", "Khan");
// function addNumbers(num1, num2) {
//   return num1 + num2;
// }
// document.write(addNumbers(5, 10));
// function calculator(num1, num2, operator) {
//   if (operator === "+") return num1 + num2;
//   if (operator === "-") return num1 - num2;
//   if (operator === "*") return num1 * num2;
//   if (operator === "/") return num1 / num2;
// }

// document.write(calculator(10, 5, "+"));

// function square(num) {
//   return num * num;
// }
// document.write(square(4));

// function factorial(num) {
//   var fact = 1;
//   for (var i = 1; i <= num; i++) {
//     fact *= i;
//   }
//   return fact;
// }
// document.write(factorial(5));

// function showCounting(start, end) {
//   for (var i = start; i <= end; i++) {
//     document.write(i + "<br>");
//   }
// }
// showCounting(1, 10);
// function calculateHypotenuse(base, perpendicular) {
//   function calculateSquare(x) {
//     return x * x;
//   }
//   return Math.sqrt(
//     calculateSquare(base) + calculateSquare(perpendicular)
//   );
// }
// document.write(calculateHypotenuse(3, 4));  
// function rectangleArea(width, height) {
//   return width * height;
// }
// document.write(rectangleArea(5, 10));
// var w = 7;
// var h = 4;
// document.write(rectangleArea(w, h));
// function isPalindrome(str) {
//   var reverse = str.split("").reverse().join("");
//   return str === reverse;
// }
// document.write(isPalindrome("madam"));
// function capitalizeWords(str) {
//   var words = str.split(" ");
//   for (var i = 0; i < words.length; i++) {
//     words[i] = words[i][0].toUpperCase() + words[i].slice(1);
//   }
//   return words.join(" ");
// }
// document.write(capitalizeWords("the quick brown fox"));
// function longestWord(str) {
//   var words = str.split(" ");
//   var longest = words[0];

//   for (var i = 1; i < words.length; i++) {
//     if (words[i].length > longest.length) {
//       longest = words[i];
//     }
//   }
//   return longest;
// }
// document.write(longestWord("Web Development Tutorial"));
// function countLetter(str, letter) {
//   var count = 0;
//   for (var i = 0; i < str.length; i++) {
//     if (str[i] === letter) {
//       count++;
//     }
//   }
//   return count;
// }
// document.write(countLetter("JSResourceS.com", "o"));
// function calcCircumference(radius) {
//   var circumference = 2 * Math.PI * radius;
//   document.write("The circumference is " + circumference);
// }
// calcCircumference(5);
// function calcArea(radius) {-
//   var area = Math.PI * radius * radius;
//   document.write("The area is " + area);
// }
// calcArea(5);


// Q1. Write a function that displays current date & time in your browser.

function todaytime(){
    var time = new Date();
    console.log(time);
}
todaytime();

// Q2. Write a function that takes first & last name and then it 
// greets the user using his full name.

// function greetUser(){
//     document.write(`welcome to the website ${firstName} ${lastName}`);
    
// }
// var firstName =prompt("enter your first name");
// var lastName =prompt("enter your last name");
// greetUser();

// Q3. Write a function that adds two numbers (input by user)
// and returns the sum of two numbers.

// function sum(){
//     console.log(a+b);
    
// }
// var a =Number(prompt("enter number"));
// var b =Number(prompt("enter number"));

// sum();

// Q4. Calculator:
// Write a function that takes three arguments num1, num2
// & operator & compute the desired operation. Return and
// show the desired result in your browser.
function calculator(num1,num2,oper){
    

}
calculator(num1,num2,oper)

// Q5. Write a function that squares its argument.

// Q6. Write a function that computes factorial of a number.

// Q7. Write a function that take start and end number as inputs
// & display counting in your browser.

// Q8. Write a nested function that computes hypotenuse of a
// right angle triangle.
// Hypotenuse2 = Base2 + Perpendicular2
// Take base and perpendicular as inputs.
// Outer function : calculateHypotenuse()
// Inner function: calculateSquare()
