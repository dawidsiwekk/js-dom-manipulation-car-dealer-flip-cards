"use strict";

/* -------------------------------------------------
   1) SCROLL-OBSERVER: Tildel .show-animate ved scroll
--------------------------------------------------- */
const sections = document.querySelectorAll("section");

// Overvåg scroll og aktiver .show-animate på sektioner
window.onscroll = () => {
  sections.forEach((sec) => {
    const scrollDistance = window.scrollY;
    const secDistance = sec.offsetTop;

    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

/* -------------------------------------------------
   2) HOVER-EFFEKT PÅ FØRSTE SEKTION (eksempel)
--------------------------------------------------- */
const sectionOne = document.querySelector(".sec1");

if (sectionOne) {
  sectionOne.addEventListener("mouseover", function () {
    this.classList.add("scale");
  });

  sectionOne.addEventListener("mouseout", function () {
    this.classList.remove("scale");
  });
}


// NYT NYT Vanilla JS

const soundLambo = new Audio("../sound/car-engine-sound.mp3");
const soundPorsche = new Audio("../sound/car-engine-sound.mp3");
const soundMercedes = new Audio("../sound/car-engine-sound.mp3");

const lamboCard = document.getElementById("lamboCard");
const porscheCard = document.getElementById("porscheCard");
const mercedesCard = document.getElementById("mercedesCard");

if (lamboCard) {
   lamboCard.addEventListener("click", function() {
      soundLambo.play();
      lamboCard.classList.toggle("flipped");
   });
}

if (bearCard) {
   bearCard.addEventListener("click", function() {
      soundBear.play();
      bearCard.classList.toggle("flipped");
   });
}

if (dogCard) {
   dogCard.addEventListener("click", function() {
      soundDog.play();
      dogCard.classList.toggle("flipped");
   });
}