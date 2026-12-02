let originalObj = {
    name: 'Imran', 
    address: {city: 'Sylhet'}
}

let shallowCopy = {...originalObj};
let deepCopy = JSON.parse(JSON.stringify(originalObj));

document.getElementById("initial-obj").innerHTML =
    "Name: " +
    originalObj.name +
    "<br>" +
    "Address: " +
    originalObj.address.city +
    "<br>";

originalObj.address.city = 'Dhaka';

document.getElementById('original-city-changed').innerHTML = "City Changed to: " + originalObj.address.city + "<br>";

document.getElementById("shallow-copy").innerHTML =
    "Name: " +
    shallowCopy.name +
    "<br>" +
    "Address: " +
    shallowCopy.address.city +
    "<br>";

document.getElementById("deep-copy").innerHTML =
    "Name: " +
    deepCopy.name +
    "<br>" +
    "Address: " +
    deepCopy.address.city +
    "<br>";