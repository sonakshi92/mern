const heading = document.getElementById("heading");
const input = document.getElementById("input-text");
const greetBtn = document.getElementById("greet");

// Boxes
const box1 = document.getElementById("box-1");
const box2 = document.getElementById("box-2");
const box3 = document.getElementById("box-3");
const box4 = document.getElementById("box-4");

// Greet User
greetBtn.addEventListener("click", function () {
    let name = input.value.trim();

    if (name === "") {
        heading.innerText = "Hello";
    } else {
        heading.innerText = "Hello, " + name + "!";
    }
});

// Change Box Colors
box1.addEventListener("click", function () {
    box1.style.backgroundColor = "red";
});

box2.addEventListener("click", function () {
    box2.style.backgroundColor = "blue";
});

box3.addEventListener("click", function () {
    box3.style.backgroundColor = "green";
});

box4.addEventListener("click", function () {
    box4.style.backgroundColor = "yellow";
});