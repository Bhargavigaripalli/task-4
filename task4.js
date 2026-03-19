// Functions + ES6
//  Basic Functions
// task-1
function printHello() {
    console.log("Hello World")
}
printHello()  //function call

// task-2
// let name1 = prompt("Enter your name:");     giving the name 
// function welcomeUser(name1) {
//     console.log("Welcome " + name1);
// }
// welcomeUser(name1);

// task-3
//  let num1 = Number(prompt("Enter first number:"))  reading the numbers here
// let num2 = Number(prompt("Enter second number:"))
// function sum1(num1, num2) {
//     console.log(num1 + num2);
// }
// sum1(num1, num2);

// task-4
// let num1=Number(prompt("enter the number"))
// function evenodd(num1){
//     if(num1%2==0){    //checking whether the number is even or not 
//         console.log("given number is even number")
//     }
//     else{     //if not it directly print this statement
//         console.log("given number is odd number")
//     }
// }
// evenodd(num1)

// task-5
// let num1=Number(prompt("enter the number"))
// function square(num1){
//     console.log(num1*num1)
// }
// square(num1)

// task-6
//    let num1 = Number(prompt("Enter first number:"));  
// let num2 = Number(prompt("Enter second number:"));  
// let num3 = Number(prompt("Enter third number:"));  

// function greater(a, b, c) {
//     if (a > b && a > c) {
//         console.log(`${a} is the greatest`);
//     } else if (b > a && b > c) {
//         console.log(`${b} is the greatest`);
//     } else if (c > a && c > b) {
//         console.log(`${c} is the greatest`);
//     } else {
//         console.log("Two or more numbers are equal and greatest");
//     }
// }
// greater(num1, num2, num3);

// task-7
function checkAge(age = 18) {
    if (age >= 18) {
        console.log(`You are ${age} years old and eligible.`);
    } else {
        console.log(`You are ${age} years old and not eligible.`);
    }
}
checkAge(); // Uses default age = 18
// Calling the function with a specific age
checkAge(25);
checkAge(16);

// task-8
// function getFullName(firstName, lastName) {
//     return `${firstName} ${lastName}`;
// }
// let firstName = prompt("Enter your first name:");
// let lastName = prompt("Enter your last name:");
// console.log("Full Name:", getFullName(firstName, lastName));

// Return & Scope (9–14)
// task-9
//  function multiplyFromInput() {
//     let a = Number(prompt("Enter first number:"));
//     let b = Number(prompt("Enter second number:"));
//     let c = Number(prompt("Enter third number:"));

//     return a * b * c;   
// }

// let result = multiplyFromInput();  //function call
// console.log("Multiplication:", result); 

// // task-10
//  function showDifference() {

//     // VAR (function scoped, can re-declare & re-assign)
//     var a = Number(prompt("enter the number"))
//     var a = 20; // re-declared
//     a = 30;     // re-assigned
//     console.log("var:", a);

//     // LET (block scoped, cannot re-declare, can re-assign)
//     let b = Number(prompt("enter the number"))
//     // let b = 20; Error (cannot re-declare)
//     b = 25; //  re-assign allowed
//     console.log("let:", b);

//     // CONST (block scoped, cannot re-declare, cannot re-assign)
//     const c = Number(prompt("enter the number"))
//     // const c = 20;  Error
//     // c = 30;  Error
//     console.log("const:", c);

//     // Block scope example
//     if (true) {
//         var x = 100;   // accessible outside block
//         let y = 200;   // block scoped
//         const z = 300; // block scoped
//     }

//     console.log("var x:", x); // works
//     // console.log(y);  Error
//     // console.log(z);  Error
// }

// // Call function
// showDifference();

// task-11

function outerFunction() {
    console.log("This is the outer function");

    function innerFunction() {
        console.log("This is the inner function");
    }

    // Calling inner function inside outer function
    innerFunction();
}
outerFunction();
// Calling outer function
 

// task-12
var a=10
function globe(){
    console.log(a) //it is global scope so here we used the var data type so we can access
}
globe()

// task-13
// {
//     let b=10 
// }
// console.log(b) // it returns the reference since here  let is a block scope so inside the block only it returns


// task-14

function testHoisting() {
    console.log(a) //  undefined (hoisted)
    // console.log(b) // here it returns reference error 
    var a = 10;
    // let b=20;    //here the code will not execute 
    console.log(a) 
    // console.log(b)
}

testHoisting();
//  Function Types (15–20)
// task-15

 // Normal function
function add1(d, e) {
    return d + e;
}
console.log(add1(2, 3));
// Anonymous function (function expression)
var add2 = function(d, e) {
    return d + e;
};
console.log(add2(2, 3));

// task-16
 // Normal function
function addNormal(a, b) {
    return a + b;
}
console.log(addNormal(2, 3));  

// Arrow function
const addArrow = (a, b) => a + b;
console.log(addArrow(2, 3));   


// task-17
 const multiply = (a, b) => a * b;
console.log(multiply(3, 4)); // Output: 12

// task-18
let greet = function() {
    console.log("Hello World");
};
greet();   // Calling the function

// task-19
// const person = {
//     name: "Bhargavi",
//     greet: function() {
//         setTimeout(function() {
//             console.log("Hello " + this.name);
//         }, 1000);
//     }
// };
// person.greet();    // normal function using this 

// const person = {
//     name: "Bhargavi",
//     greet: function() {
//         setTimeout(() => {
//             console.log("Hello " + this.name);
//         }, 1000);
//     }
// };

// person.greet();   //arrow function using this keyword


// task-20
(function() {
    console.log("Executed immediately");
})();    //normal function in iife


(() => {
    console.log("Executed immediately");
})();  //arrow function in iife


// Callback & Higher Order Functions (21–25)
// task-21

function executeFunction(callback) {
    callback(); // calling the passed function
}

// Another function
function sayHello() {
    console.log("Hello World");
} 
executeFunction(sayHello);  // Passing function as argument

// task-22
 
// function add(x, y) {
//     return x+ y;   //addition function
// }

// function sub(x, y) {
//     return x - y;    //subtraction function
// }

// function mul(x, y) {
//     return x * y;  //multiplication function
// }

 
// function calculator(x, y, operation) {
//     return operation(x, y);   //  Calculator function (callback)
// }
 
// let x = Number(prompt("Enter first number:"))
// let y = Number(prompt("Enter second number:"))
// let choice = prompt("Enter operation (add / sub / mul):")
// let result;

// if (choice === "add") {
//     result = calculator(x, y, add);
// } else if (choice === "sub") {
//     result = calculator(x, y, sub);
// } else if (choice === "mul") {
//     result = calculator(x, y, mul);
// } else {
//     result = "Invalid operation";
// }

// console.log("Result:", result);
// alert("Result: " + result);

// task-23
const processUser = (name, callback) => {    //function definition
    console.log(callback(name) + " welcome");
};

processUser("John", (name) => "Hi " + name); //function call


// task-24
// Function to simulate delay
// function delayExecution(callback, time) {
//     setTimeout(callback, time);
// }

// // Callback function
// function sayHello() {
//     console.log("Hello after delay");
// }
// // Calling function
// delayExecution(sayHello, 2000); // 2000 ms = 2 seconds

// task-25
const customMap = (arr, callback) => {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
};

let result = customMap([5, 10, 15], (num) => num + 1);
console.log(result);

// Currying (26–28)
// task-26
function add(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

// Calling
console.log(add(1)(2)(3)); 


// task-27
const multi= a => b => c => a * b * c;

console.log(multi(2)(3)(4)); // 24

// task-28
const greeting = greeting => name => message =>
    `${greeting} ${name}, ${message}`;

console.log(greeting("Hello")("John")("Good Morning"));

// Generator Function (29–31)
// task-29
function* messageGenerator() {
    yield "Hello ";
    yield "Welcome ";
    yield "Goodbye ";
}

// Create generator object
const gen = messageGenerator();

// Access values
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);


// task-30
 
function* numberGenerator() {
    for (let i = 1; i <= 5; i++) {
        yield i;
    }
}
for (let num of numberGenerator()) {
    console.log(num);
}

// task-31
function* numbers() {
    let i = 1;
    while (true) {
        yield i++;
    }
}
const g = numbers();
console.log(g.next().value); // 1
console.log(g.next().value); // 2
console.log(g.next().value); // 3


// Spread Operator (32–34)
// task-32
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];

console.log(merged);

// task-33
let user = {
    name: "John",
    age: 25,
    city: "Chennai"
};
let updatedUser = {
    ...user,     // Clone and modify one property
    age: 30
};

console.log(updatedUser);


// task-34
let arr4 = [1, 2, 3];
let arr5 = [4, 5];
let arr6 = [6, 7];
let merge = [...arr4, ...arr5, ...arr6, 8, 9];   // Merge arrays + add extra values
console.log(merge);

// Rest Operator (35–37)
// task-35
function sum(...args) {
    let total = 0;
    for (let num of args) {
        total += num;
    }
    return total;
}
console.log(sum(1, 2, 3));        
console.log(sum(5, 10, 15, 20));   


// task-36
function showArgs(a, b, ...rest) {
    console.log("First:", a);
    console.log("Second:", b);
    console.log("Extra arguments:", rest);
}
showArgs(10, 20, 30, 40, 50);

// task-37
function findMax(...numbers) {
    let max = numbers[0];
    for (let num of numbers) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}
console.log(findMax(10, 5, 25, 8));  

// Switch Case (38–40)
// task-38
// let day = Number(prompt("Enter number (1-7):"));

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");
// }

// task-39
// let p = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /):");

// let res;

// switch (operator) {
//     case "+":
//         res = p + b;
//         break;
//     case "-":
//         res  = p - b;
//         break;
//     case "*":
//         res  = p* b;
//         break;
//     case "/":
//         if (b !== 0) {
//             res  = p / b;
//         } else {
//             res  = "Cannot divide by zero";
//         }
//         break;
//     default:
//         res  = "Invalid operator";
// }

// console.log("Result:", res );
// alert("Result: " + res  );


// task-40
// let marks = Number(prompt("Enter your marks:"));

// if (marks >= 90) {
//     console.log("Grade: A");
// } else if (marks >= 75) {
//     console.log("Grade: B");
// } else if (marks >= 50) {
//     console.log("Grade: C");
// } else {
//     console.log("Grade: Fail");
// }
