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
