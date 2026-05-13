const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// toggle menu open and close when hamburger is clicked
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

// close menu when a link is clicked
function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
}
