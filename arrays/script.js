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