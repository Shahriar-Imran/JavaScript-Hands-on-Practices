let person = {
    "first-name": "Max",
    age: 30,
    hobbies: ["Sports", "Cooking"],
    greet: function () {
        alert("Hi there!");
    },
    1.5: "hello",
};

person.isAdmin = true;
delete person.age;
console.log(person["first-name"]);
console.log(person[1.5]);