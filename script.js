const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website inquiry — ${data.get('interest')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterest: ${data.get('interest')}\n\n${data.get('message')}`);
  window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
});

// Vehicle catalog quote buttons prefill the inquiry form.
document.querySelectorAll('.vehicle-quote').forEach(button => {
  button.addEventListener('click', () => {
    const vehicle = button.dataset.vehicle;
    const message = document.getElementById('inquiry-message');
    const interest = document.querySelector('#contact-form select[name="interest"]');
    if (interest) interest.value = 'Vehicle sourcing';
    if (message) message.value = `I am interested in sourcing a ${vehicle}. Please contact me with options, availability, and a quotation.`;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    if (message) window.setTimeout(() => message.focus(), 500);
  });
});
