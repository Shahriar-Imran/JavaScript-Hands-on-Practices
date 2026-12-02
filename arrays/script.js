const fruits = ['Apple', 'Orange', 'Banana', 'Mango'];
let len = fruits.length;
let text = "<ul>";

const elements = document.getElementById('array-elements');

for(let i = 0; i < len; i++) {
    text += "<li>" + fruits[i] + "</li>";
}

text += "</ul>";
text += "<h2>Ordered list of the fruits</h2>";
text += "<ol>"

fruits.forEach((value) => {
    text += "<li>" + value + "</li>";
});

text += "</ol>";
elements.innerHTML = text;

const myObj = {
    name: "John",
    age: 30,
    cars: [
        { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
        { name: "BMW", models: ["320", "X3", "X5"] },
        { name: "Fiat", models: ["500", "Panda"] }
    ]
};

text = "";

for (let car of myObj.cars) {
    text += "<h3>" + car.name + "</h3>"
    for(let model of car.models) {
        text += model + "<br>";
    }
}

document.getElementById('nested-elements').innerHTML = text;

const myAr = [27, 30, 45, 40, 42, 29, 35];
let first = myAr.find(myFunction);
let last = myAr.findLast(myFunction);
let firstIdx = myAr.findIndex(myFunction);
let lastIdx = myAr.findLastIndex(myFunction);

document.getElementById("all-elements").innerHTML = myAr;
document.getElementById("first-element").innerHTML = "The first element over 30 is " + first;
document.getElementById("last-element").innerHTML = "The last element over 30 is " + last;
document.getElementById("first-index").innerHTML = "The first index having over 30 is " + firstIdx;
document.getElementById("last-index").innerHTML =
    "The last index having over 30 is " + lastIdx;

function myFunction(value, index, array) {
    return value > 30;
}
myAr.push(100);
myAr.sort(function(a, b) {return a - b});
document.getElementById('sorted-array').innerHTML = myAr;
myAr.reverse();
document.getElementById("reversed-array").innerHTML = myAr;

setTimeout(function() {
    let demo = document.getElementById("set-timeout");
    demo.innerHTML = "Hello!" + "<br>";
}, 3000)

setInterval(function() {
    const date = new Date();
    document.getElementById('time-interval').innerHTML = date.toLocaleTimeString();
}, 1000);