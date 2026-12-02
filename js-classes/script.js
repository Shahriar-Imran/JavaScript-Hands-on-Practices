class Car {
    constructor(name, year) {
        this.name = name;
        this.year = year;
    }

    age() {
        const date = new Date();
        return date.getFullYear() - this.year;
    }
}

const car = new Car("Ford", 2014);

document.getElementById("car-details").innerHTML = "Name: " + car.name + "<br>" + 
    "Year: " + car.year;

document.getElementById("car-age").innerHTML = "Age of the Car is " + car.age();

class Address {
    constructor(city) {
        this.city = city;
    }
}

class Person extends Address {
    constructor(name, age, city) {
        super(city);
        this.name = name;
        this.age = age;
    }
    show() {
        return "Name: " + this.name + "<br>" 
        + "Age: " + this.age + "<br>" + "Address: "
        + this.city;
    }
}

const person = new Person("Imran", 24, "Sylhet");
document.getElementById('person-details').innerHTML = person.show();