
/*let name = "Ahmed";
let age = 25;
let birthYear = 2026 - age;
console.log(`Hello ${name}! You are ${age} years old, and you were born around ${birthYear}.`);*/



/*let egp = Number(prompt("Enter amount in EGP:"));
let usd = (egp / 47.22).toFixed(2);
let eur = (egp / 54.35).toFixed(2);
let gbp = (egp / 61.95).toFixed(2);

console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP `);*/



/*let num = Number(prompt("Enter a number:"));

if (num % 2 === 0) {
  console.log(`${num} is an even number `);
} else {
  console.log(`${num} is an odd number `);
}*/



/*let hour = 14;

if (hour >= 0 && hour <= 11) {
  console.log("Good morning");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening");
} else {
  console.log("Invalid hour");
}*/



/*let score1 = Number(prompt("Enter first score:"));
let score2 = Number(prompt("Enter second score:"));
let score3 = Number(prompt("Enter third score:"));

let average = ((score1 + score2 + score3) / 3).toFixed(2);

if (average >= 50) {
  console.log(`Average: ${average}, Status: Pass `);
} else {
  console.log(`Average: ${average}, Status: Fail `);
}*/




/*let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let result;

switch (operator) {
    case "+": result = num1 + num2; break;
    case "-": result = num1 - num2; break;
    case "*": result = num1 * num2; break;
    case "/": result = num1 / num2; break;
}

console.log(`${num1} ${operator} ${num2} = ${result} `);*/



/*let num = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
  console.log(`${num} x ${i} = ${num * i}`);
}*/



/*for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}*/



/*let factorial = 1;

for (let i = 1; i <= 5; i++) {
  factorial *= i;
}

console.log(factorial)*/



/*let n = 1;

while (n * n <= 50) {
  n++;
}

console.log(n);*/



/*let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log(`After swapping: num1=${num1}, num2=${num2} `);*/




let age = Number(prompt("Enter your age:"));
let ticketInput = prompt("Do you have a ticket? (yes/no):");
let hasTicket = ticketInput === "yes";

if (age >= 18 || hasTicket) {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}




/*let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));
let largest;

if (a >= b) {
  if (a >= c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b >= c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log(`Largest number is: ${largest} `);*/



/*let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));

let regular = 0;
let overtime = 0;

if (hours <= 40) {
  regular = hours * rate;
} else {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
}

let total = regular + overtime;

console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total} `);*/




/*let weight = Number(prompt("Enter weight in kg:"));
let height = Number(prompt("Enter height in meters:"));

let bmi = (weight / (height * height)).toFixed(2);
let category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi <= 24.9) {
  category = "Normal weight";
} else if (bmi <= 29.9) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log(`BMI: ${bmi} - ${category} `);*/





/*let subtotal = Number(prompt("Enter purchase amount:"));
let tax = subtotal * 0.10;
let discount = 0;

if (subtotal > 100) {
  discount = subtotal * 0.5
}

let final = subtotal + tax - discount;

console.log(`Subtotal: $${subtotal}, Tax: $${tax}, Discount: $${discount}, Final: $${final} `);*/





/*let balance = Number(prompt("Enter current balance:"));
let operation = prompt("Choose operation: (1) Balance, (2) Withdraw, (3) Deposit, (4) Exit");

switch (operation) {
  case "1":
    console.log(`Your balance is: $${ balance } `);
    break;

  case "2":
    let withdrawAmount = Number(prompt("Enter amount to withdraw:"));
    if (withdrawAmount <= balance) {
      balance -= withdrawAmount;
      console.log(`Withdrew $${ withdrawAmount }.New balance: $${ balance } `);
    } else {
      console.log("Insufficient balance");
    }
    break;

  case "3":
    let depositAmount = Number(prompt("Enter amount to deposit:"));
    balance += depositAmount;
    console.log(`Deposited $${ depositAmount }.New balance: $${ balance } `);
    break;

  case "4":
    console.log("Thank you for using our ATM. Goodbye!");
    break;

  default:
    console.log("Invalid operation");
}*/




/*for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}*/




/*let rows = Number(prompt("Enter number of rows:"));

for (let i = 1; i <= rows; i++) {
  let stars = "";
  for (let j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
}*/



/*let num = Number(prompt("Enter a number:"));
let sum = 0;

while (num > 0) {
  sum += num % 10;
  num = Math.floor(num / 10);
}

console.log(`Sum of digits: ${sum} `);*/