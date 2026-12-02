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