// Simple form handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const query = document.getElementById('query').value;
  const msg = `Thank you, ${name}! I will get back to you at ${email}.`;
  document.getElementById('formMsg').innerText = msg;
  this.reset();
});
