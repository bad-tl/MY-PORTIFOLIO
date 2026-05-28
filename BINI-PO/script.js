// Mobile Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Typing Animation

const text = [
    "Front-End Developer",
    "Web Designer",
    "Computer Science Student"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing-text").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;

        setTimeout(type, 1000);
    } else{
        setTimeout(type, 100);
    }

})();