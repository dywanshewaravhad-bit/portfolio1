// ==============================
// Smooth Scroll Active Navbar
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ==============================
// Navbar Shadow on Scroll
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";
    } else {
        header.style.boxShadow = "none";
    }

});

// ==============================
// Scroll To Top Button
// ==============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
bottom:25px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#38bdf8;
color:white;
font-size:22px;
cursor:pointer;
display:none;
box-shadow:0 5px 15px rgba(0,0,0,.3);
transition:.3s;
z-index:999;
`;

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

// ==============================
// Typing Effect
// ==============================

const text = [
"Data Analyst",
"Python Developer",
"Power BI Developer",
"Aspiring Data Scientist"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(document.querySelector(".home-content h2")){

        if(count === text.length){

            count = 0;

        }

        currentText = text[count];

        letter = currentText.slice(0, ++index);

        document.querySelector(".home-content h2").textContent = letter;

        if(letter.length === currentText.length){

            count++;

            index = 0;

            setTimeout(type,1500);

        }else{

            setTimeout(type,120);

        }

    }

})();

// ==============================
// Fade Animation
// ==============================

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

const hiddenElements=document.querySelectorAll(
".project-card,.skill,.certificate-box,.about-container,.home-content,.home-image"
);

hiddenElements.forEach((el)=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition="1s";

observer.observe(el);

});

// ==============================
// Contact Form
// ==============================

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank You 😊\n\nYour message has been sent successfully!");

form.reset();

});