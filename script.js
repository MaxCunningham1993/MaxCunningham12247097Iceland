// Basic interactivity: form handling, mobile nav toggle, year
document.getElementById('year')?.textContent = new Date().getFullYear();
document.querySelectorAll('[id^=year]').forEach(el => el.textContent = new Date().getFullYear());

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
if(navToggle){
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    document.querySelector('.main-nav').classList.toggle('open');
  });
}

// Form submit handler with client-side validation and friendly UX
function handleFormSubmit(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const consent = form.consent.checked;
  const msgEl = document.getElementById('formMessage');

  if(!name || !email || !consent){
    msgEl.textContent = 'Please complete required fields and accept consent.';
    return false;
  }

  // Show loading state
  msgEl.textContent = 'Sending…';

  // Submit via fetch to Formspree (or your endpoint)
  fetch(form.action, {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: new FormData(form)
  }).then(response => {
    if(response.ok){
      msgEl.textContent = 'Thanks! We sent a sample 3-day itinerary to your email.';
      form.reset();
    } else {
      response.json().then(data => {
        msgEl.textContent = data?.error || 'There was a problem sending your enquiry.';
      }).catch(()=> msgEl.textContent = 'There was a problem sending your enquiry.');
    }
  }).catch(()=> {
    msgEl.textContent = 'Network error. Try again later.';
  });

  return false;
}
