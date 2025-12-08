let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    // navbar.classList.toggle('bx-x');
    navbar.classList.toggle('active')
}

let navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
    link.onclick = () => {
        navbar.classList.remove('active');
    };
});

const cardsContainer = document.querySelector(".cards");
let cards = document.querySelectorAll(".card");

const visibleCards = 3;
const cardWidth = 270;
let currentIndex = visibleCards;

for (let i = 0; i < visibleCards; i++) {
  const firstClone = cards[i].cloneNode(true);
  const lastClone = cards[cards.length - 1 - i].cloneNode(true);

  cardsContainer.appendChild(firstClone);
  cardsContainer.insertBefore(lastClone, cardsContainer.firstChild);
}

cards = document.querySelectorAll(".card");

function updateCarousel(animate = true) {
  const offset = -currentIndex * cardWidth;
  cardsContainer.style.transition = animate ? "transform 0.5s ease" : "none";
  cardsContainer.style.transform = `translateX(${offset}px)`;
}

function autoSlide() {
  currentIndex++;
  updateCarousel();

  if (currentIndex >= cards.length - visibleCards) {
    setTimeout(() => {
      currentIndex = visibleCards;
      updateCarousel(false);
    }, 500);
  }
}

updateCarousel(false);

setInterval(autoSlide, 3000);