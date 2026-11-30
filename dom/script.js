const para = document.getElementById('p1');

para.innerHTML = "Changed Text";

const img = document.getElementById('image1');
img.src = "../images/159-5000x2460.jpg";

const date = document.querySelector('.Date');
date.innerHTML = "Date: " + Date();

para.style.color = "blue";

const btn = document.querySelector('.ViewDate');

btn.addEventListener('click', function() {
    document.querySelector('.today-date').innerHTML = Date();
})

document.addEventListener('mousemove', (event)=> {
    const moveMouse = document.getElementById('mouse-position');
    moveMouse.innerHTML = "X: " + event.clientX + "<br>" + " Y: " + event.clientY;
})