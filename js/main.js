//  1


// var name = prompt("enter your name:");
// var age = Number(prompt("enter your age :"));

// var birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age +
//     " years old and you were born around " + birthYear);
 
// 2

// var egp = Number(prompt("Enter Amount in EGP :"));

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd.toFixed(2) +
//     " USD, €" + eur.toFixed(2) +
//     " EUR, £" + gbp.toFixed(2) + " GBP");

// 3

// var num = Number(prompt(" enter a number :"));

// if (num % 2 === 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }

// 4


// var hour = Number(prompt("Enter the hour (0-23):"));

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");
// } else {
//     console.log("Invalid hour!");
// }



// 5

// var score1 = Number(prompt(" enter first score:"));
// var score2 = Number(prompt("Enter second score:"));
// var score3 = Number(prompt("Enter third score:"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log("Average: " + average.toFixed(2) + ", Status: Pass");
// } else {
//     console.log("Average: " + average.toFixed(2) + ", Status: Fail");
// }

// 6

// var num1 = Number(prompt("Enter first Number:"));
// var num2 = Number(prompt("Enter Second number:"));
// var operator = prompt("Enter operator (+, -, *, /):");

// var result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;

//     case "-":
//         result = num1 - num2;
//         break;

//     case "*":
//         result = num1 * num2;
//         break;

//     case "/":
//         result = num1 / num2;
//         break;

//     default:
//         console.log("Invalid operator");
// }

// if (operator === "+" || operator === "-" ||
//     operator === "*" || operator === "/") {
//     console.log(num1 + " " + operator + " " + num2 + " = " + result);
// }

// 7

// var num = Number(prompt("Enter a number:"));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }

// 8

// for (var i = 2; i <= 10; i += 2) {
//     console.log(i);
// }

// 9

// var factorial = 1;

// for (var i = 5; i >= 1; i--) {
//     factorial = factorial * i;
// }

// console.log(factorial);

// 10

// var n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);

// 11

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// 12

// var age = Number(prompt("Enter your age:"));
// var hasTicket = prompt("Do you have a ticket? (yes/no)");

// var access = age >= 18 || hasTicket === "yes";

// console.log("Access granted: " + access);

// 13

// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));

// var largest;

// if (a >= b) {
//     if (a >= c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b >= c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }

// console.log("Largest number is: " + largest);

// 14

// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate: "));

// var regular;
// var overtime;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular +
//     ", Overtime: $" + overtime +
//     ", Total: $" + total);

// 15

// var weight = Number(prompt("Enter your weight in kg:"));
// var height = Number(prompt("Enter your height in meters:"));

// var bmi = weight / (height * height);

// var category;

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// 16

// var amount = Number(prompt("Enter Purchase Amount:"));

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount +
//     ", Tax: $" + tax +
//     ", Discount: $" + discount +
//     ", Final: $" + finalPrice);

// 17

// var currentBalance = 500;

// var operation = Number(prompt(
//     "Choose operation: 1-Balance, 2-Withdraw, 3-Deposit"
// ));

// var amount;

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         amount = Number(prompt("Enter amount to withdraw:"));

//         if (amount > 0 && amount <= currentBalance) {
//             currentBalance = currentBalance - amount;

//             console.log("Withdrew $" + amount +
//                 ". New balance: $" + currentBalance);
//         } else {
//             console.log("Invalid amount or insufficient balance");
//         }
//         break;

//     case 3:
//         amount = Number(prompt("Enter amount to deposit:"));

//         if (amount > 0) {
//             currentBalance = currentBalance + amount;

//             console.log("Deposited $" + amount +
//                 ". New balance: $" + currentBalance);
//         } else {
//             console.log("Invalid amount");
//         }
//         break;

//     default:
//         console.log("Invalid operation");
// }

// 18

// for (var i = 1; i <= 100; i++) {

//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");

//     } else if (i % 3 === 0) {
//         console.log("Fizz");

//     } else if (i % 5 === 0) {
//         console.log("Buzz");

//     } else {
//         console.log(i);
//     }

// }

// 19

// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {

//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }

// 20

// var num = prompt("Enter a number:");

// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);
