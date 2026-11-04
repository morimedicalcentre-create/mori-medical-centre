const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const topic = String(data.get('topic') || 'General enquiry');
  const message = String(data.get('message') || '').trim();

  if (!name || !phone || !message) return;

  const text = `Hello Mori Medical Centre.\\nName: ${name}\\nPhone: ${phone}\\nEnquiry: ${topic}\\nMessage: ${message}`;
  const url = `https://wa.me/254717410663?text=${encodeURIComponent(text)}`;
  document.getElementById('formStatus').textContent = 'Opening WhatsApp. Please review your message before sending.';
  window.open(url, '_blank', 'noopener');
});
