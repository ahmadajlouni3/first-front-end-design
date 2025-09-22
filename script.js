// SMOOTH SCROLL
function scrollToSection(id){
  document.querySelector(id).scrollIntoView({behavior:'smooth'});
}

// HAMBURGER MENU
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// SERVICE FILTER
const filterButtons = document.querySelectorAll('.service-filters button');
const serviceCards = document.querySelectorAll('.service-card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.filter;
    serviceCards.forEach(card => {
      card.style.display = category === 'all' || card.dataset.category === category ? 'block' : 'none';
    });
  });
});

// PLAN SELECTION
const planButtons = document.querySelectorAll('.select-plan');
planButtons.forEach(button => {
  button.addEventListener('click', () => {
    planButtons.forEach(btn => btn.textContent='Choose Plan');
    button.textContent='Selected ✓';
  });
});

// CONTACT FORM ALERT
const contactForm = document.querySelector('#contact form');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  alert('Message sent! Thank you.');
  contactForm.reset();
});
