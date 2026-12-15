// Get all navigation links
const navLinks = document.querySelectorAll('.navbar nav a');

// Get all portfolio sections
const sections = document.querySelectorAll('main section[id]');


// Navigation click event
navLinks.forEach((link) => {

  link.addEventListener('click', () => {

    navLinks.forEach((item) => {
      item.classList.remove('active');
    });

    link.classList.add('active');

  });

});


// Highlight active section while scrolling
function updateActiveLink() {

  let current = 'home';

  sections.forEach((section) => {

    if (window.scrollY >= section.offsetTop - 190) {
      current = section.id;
    }

  });


  navLinks.forEach((link) => {

    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );

  });

}


// Scroll event
window.addEventListener('scroll', updateActiveLink);


// Page load event
window.addEventListener('load', updateActiveLink);