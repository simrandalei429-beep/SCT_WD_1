const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function(){

if(window.scrollY > 50){

navbar.classList.add("scrolled");

}

else{

navbar.classList.remove("scrolled");

}

});

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function(){

navLinks.classList.toggle("active");

});