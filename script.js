// Mobile Menu

const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.onclick = () => {
    navLinks.classList.toggle("active");
};

// Scroll Animation

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){
entry.target.classList.add("show");
}

});

});

hiddenElements.forEach((el)=>observer.observe(el));

// Close menu after clicking

document.querySelectorAll("nav ul li a").forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

});

});
