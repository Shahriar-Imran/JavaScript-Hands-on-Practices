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