// Navigation menu controls

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-nav');

// Open or close the mobile navigation menu
function setMenu(isOpen) {
  document.body.classList.toggle('menu-open', isOpen);
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

// 1. TToggle the menu when the button is clicked
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

// 2. Close the menu after a navigation link is selected
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// 3. Allow the Escape key to close the menu
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// 4. Reset the menu when switching to desktop view
window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

// ========================================
// CHAPTER III PHOTO INTERACTION
//
// Created by Fer with Copilot assistance.
//
// Allows visitors to click a photo and
// update the information box below.
//
// ========================================
const photoButtons =
    document.querySelectorAll(".photo-btn");
const descriptions =
    document.querySelectorAll(".photo-description");
photoButtons.forEach(button => {
    button.addEventListener("click", () => {
        descriptions.forEach(desc => {
            desc.classList.remove("active");
        });
        photoButtons.forEach(btn => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        const card =
            button.closest(".photo-card");

        card.querySelector(".photo-description")
            .classList.add("active");
    });
});

/*
AI Assistance Note
Created by Fer with Microsoft Copilot assistance.
Date: 12/11/2026

Prompt:
"How can I make a photo change into another photo
when a visitor taps it on my photography website?"

The code was modified and implemented by Fer
to allow the Storytelling image to switch between
a 19th birthday cake and a 20th birthday cake.
*/

//Switch images when click to from 19 to 20
const birthdayPhoto = document.getElementById("birthday-photo");
if (birthdayPhoto) {
    let showingTwenty = false;
    birthdayPhoto.addEventListener("click", () => {
        if (!showingTwenty) {
            birthdayPhoto.src = "images2/cake_20_by_fer.JPG";
            birthdayPhoto.alt = "Twentieth birthday cake";
            showingTwenty = true;
        } else {
            birthdayPhoto.src = "images2/cake19_by_fer.JPG";
            birthdayPhoto.alt = "Nineteenth birthday cake";
            showingTwenty = false;
        }
    });
}
