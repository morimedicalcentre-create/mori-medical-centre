'use strict';

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const topic = String(formData.get('topic') || 'General enquiry').trim();
    const message = String(formData.get('message') || '').trim();
    const status = document.getElementById('formStatus');

    if (!name || !phone || !message) {
      if (status) status.textContent = 'Please complete your name, phone number and message.';
      return;
    }

    const whatsappMessage = [
      'Hello Mori Medical Centre. I would like to make a general enquiry.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Enquiry type: ${topic}`,
      `Message: ${message}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/254717410663?text=${encodeURIComponent(whatsappMessage)}`;
    if (status) status.textContent = 'WhatsApp is opening. Please review your message before sending.';
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}
