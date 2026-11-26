// Navbar shadow on scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// Scroll-reveal animations
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el) => observer.observe(el));
}

// Booking form: friendly confirmation
const bookingForm = document.querySelector('#booking form');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = bookingForm.querySelector('#name').value.trim();
    alert(`Thank you, ${name}! Your booking request has been received. Our team will contact you soon.`);
    bookingForm.reset();
  });
}

// Contact form: friendly confirmation
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('#c-name').value.trim();
    alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
    contactForm.reset();
  });
}
