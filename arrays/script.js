const fruits = ['Apple', 'Orange', 'Banana', 'Mango'];
let len = fruits.length;
let text = "<ul>";

const elements = document.getElementById('array-elements');

for(let i = 0; i < len; i++) {
    text += "<li>" + fruits[i] + "</li>";
}

text += "</ul>";
elements.innerHTML = text;