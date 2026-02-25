document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'index.html';
    return;
  }

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const helloEl = document.querySelector('.hello');
  if (helloEl && user.full_name) {
    helloEl.textContent = `Hello, ${user.full_name} 👋`;
  }

  const form = document.querySelector('.hero-right form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const inputs = form.querySelectorAll('input, textarea');
      const name = inputs[0].value;
      const email = inputs[1].value;
      const message = inputs[2].value;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message })
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.error);
          return;
        }

        alert('Message sent successfully!');
        form.reset();
      } catch (err) {
        alert('Server error. Please try again.');
      }
    });
  }
});
