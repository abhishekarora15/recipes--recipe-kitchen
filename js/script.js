// ===========================
// RECIPE WEBSITE - MAIN JS
// ===========================

document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initFAQ();
  initNewsletterForm();
  initRecipeForm();
});

// ===========================
// MOBILE MENU TOGGLE
// ===========================

function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (!hamburger) return;

  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when link is clicked
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ===========================
// FAQ ACCORDION
// ===========================

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const toggle = item.querySelector('.faq-toggle');

    question.addEventListener('click', function() {
      const isOpen = answer.classList.contains('show');

      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.querySelector('.faq-answer').classList.remove('show');
          otherItem.querySelector('.faq-toggle').classList.remove('open');
        }
      });

      // Toggle current item
      answer.classList.toggle('show');
      toggle.classList.toggle('open');
    });
  });
}

// ===========================
// NEWSLETTER FORM HANDLING
// ===========================

function initNewsletterForm() {
  const forms = document.querySelectorAll('.newsletter-form');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      const messageDiv = form.querySelector('.form-message');

      // Basic email validation
      if (!isValidEmail(email)) {
        showMessage(messageDiv, 'Please enter a valid email address.', 'error');
        return;
      }

      // Simulate form submission
      messageDiv.classList.remove('success', 'error');
      messageDiv.textContent = 'Subscribing...';
      messageDiv.style.display = 'block';

      setTimeout(() => {
        showMessage(messageDiv, '✓ Thanks for subscribing! Check your email for updates.', 'success');
        emailInput.value = '';
      }, 1000);
    });
  });
}

// ===========================
// CONTACT FORM HANDLING
// ===========================

function initRecipeForm() {
  const contactForm = document.getElementById('contactForm');

  if (!contactForm) return;

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const messageDiv = document.getElementById('formMessage');

    // Basic validation
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const message = formData.get('message').trim();

    if (!name || !email || !message) {
      showMessage(messageDiv, 'Please fill in all fields.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showMessage(messageDiv, 'Please enter a valid email address.', 'error');
      return;
    }

    // Simulate form submission
    messageDiv.classList.remove('success', 'error');
    messageDiv.textContent = 'Sending...';
    messageDiv.style.display = 'block';

    setTimeout(() => {
      showMessage(messageDiv, '✓ Thank you! Your message has been sent. We\'ll get back to you soon.', 'success');
      contactForm.reset();
    }, 1500);
  });
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showMessage(messageDiv, text, type) {
  if (!messageDiv) return;

  messageDiv.textContent = text;
  messageDiv.classList.add(type);
  messageDiv.style.display = 'block';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});
