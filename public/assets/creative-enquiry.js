const form = document.querySelector('#brief-form');
const feedback = document.querySelector('#brief-feedback');
const send = document.querySelector('#send-brief');
const packageNote = document.querySelector('#enquiry-package');
const packages = JSON.parse(document.currentScript.dataset.enquiryOptions);
const projectType = form.elements.projectType;

function setPackageFromLink() {
  const selected = new URLSearchParams(location.search).get('package');
  const linked = selected && Object.hasOwn(packages, selected);
  projectType.value = linked ? selected : location.hash === '#custom-enquiry' ? 'other' : '';
  packageNote.hidden = !linked;
  packageNote.textContent = linked ? packages[selected] : '';
}

setPackageFromLink();
window.addEventListener('hashchange', setPackageFromLink);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  send.disabled = true;
  feedback.textContent = 'Sending your enquiry…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new URLSearchParams(fields),
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    if (response.ok && result.accepted === true) {
      form.reset();
      setPackageFromLink();
      feedback.textContent = 'Enquiry sent. Timra will reply by email.';
    } else if (response.status === 422) {
      feedback.textContent = 'Check your name, work email and project summary, then try again.';
    } else {
      feedback.textContent = 'We couldn’t confirm delivery. Your details are still here. Please try again.';
    }
  } catch {
    feedback.textContent = 'We couldn’t confirm delivery. Your details are still here. Please try again.';
  } finally {
    send.disabled = false;
  }
});
