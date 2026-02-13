// Typing animation
const text = ["Java Backend Developer", "Spring Boot Developer", "Problem Solver"];
let i = 0;
let j = 0;
let current = "";
let deleting = false;

function type(){
    const typing = document.querySelector(".typing");

    if(i >= text.length) i = 0;
    current = text[i];

    if(!deleting){
        typing.textContent = current.substring(0,j++);
        if(j > current.length){
            deleting = true;
            setTimeout(type,1000);
            return;
        }
    } else {
        typing.textContent = current.substring(0,j--);
        if(j === 0){
            deleting = false;
            i++;
        }
    }

    setTimeout(type, deleting ? 50 : 100);
}

type();

// Mobile menu
document.getElementById("menu-toggle").addEventListener("click", function(){
    document.getElementById("nav-links").classList.toggle("active");
});
