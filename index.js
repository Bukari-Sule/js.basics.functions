//assignment 1
function createGreeting(firstName, timeOfDay = "Hello") {

    return `${timeOfDay}, ${firstName}!`;
}

let message1 = createGreeting("Sarah", "Good Morning");
let message2 = createGreeting("Bukari");

// Output
console.log(message1);
console.log(message2);




//assignment 2
let unit = "sq ft";

const calculateArea = (length, width) => length * width;

let area = calculateArea(10, 5);

console.log(area + " " + unit);