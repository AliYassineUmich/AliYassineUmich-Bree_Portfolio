// I used this youtube video as a reference to make the hamburger menu functionality (with many tweeks) 
// https://www.youtube.com/watch?v=aNDqzlAKmZc

const menu_button = document.querySelector('.menu_button');
const menu = document.querySelector('nav')

menu_button.addEventListener('click', () => {
    menu_button.classList.toggle('active');
    menu.classList.toggle('active');
})

// Script for year taken from 
// https://www.codexworld.com/how-to/get-current-year-to-display-dynamic-year-in-copyright-using-javascript/
document.querySelector(".year").innerHTML = new Date().getFullYear();

const observer = new IntersectionObserver((list) => {
  list.forEach((image) => {
    if (image.isIntersecting) {
      image.target.classList.add('is-visible');
    }
  });

}, { threshold: 0.2 });

document.querySelectorAll('.portfolio a').forEach((image) => observer.observe(image));
document.querySelectorAll('.aboutMe img').forEach((image) => observer.observe(image));    