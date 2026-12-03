const form = document.querySelector('#brief-form');
const feedback = document.querySelector('#brief-feedback');
const send = document.querySelector('#send-brief');
const download = document.querySelector('#download-brief');
const draft = document.querySelector('#email-brief');
const projectType = form.elements.projectType;
const projectLabels = Object.fromEntries([...projectType.options].map(option => [option.value, option.text]));
function setTypeFromLink() {
  const selected = new URLSearchParams(location.search).get('package');
  if (selected && Object.hasOwn(projectLabels, selected)) {
    projectType.value = selected;
    return;
  }
  if (location.hash === '#custom-enquiry') projectType.value = 'other';
  if (location.hash === '#enquiry') projectType.value = 'creative';
}
const assistantFields = form.querySelector('[data-brief-assistant]');
const productionFields = form.querySelector('[data-brief-production]');
function updateFields() {
  const isAssistant = projectType.value === 'assistant-starter';
  assistantFields.hidden = assistantFields.disabled = !isAssistant;
  productionFields.hidden = productionFields.disabled = isAssistant;
}
function updateFromLink() {
  setTypeFromLink();
  updateFields();
}
updateFromLink();
projectType.addEventListener('change', updateFields);
window.addEventListener('hashchange', updateFromLink);

const labels = {
  projectType: 'Package or project type',
  name: 'Name',
  email: 'Email',
  business: 'Business',
  platform: 'Preferred AI platform',
  assistantType: 'Type of assistant',
  task: 'Task or challenge',
  software: 'Current tools',
  budget: 'Budget',
  monthlyOutput: 'Monthly creative output',
  editors: 'Editors',
  brands: 'Client brands',
  context: 'Desired outcome',
};

function readBrief() {
  for (const field of form.querySelectorAll('[required]')) {
    if (field.matches(':disabled')) continue;
    field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.');
  }
  if (!form.reportValidity()) return null;
  return Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
}

function plainText(brief) {
  const lines = Object.entries(labels)
    .filter(([key]) => brief[key])
    .map(([key, label]) => label + ': ' + (key === 'projectType' ? projectLabels[brief[key]] : brief[key]));
  return ['Timra project brief', '', ...lines].join('\n');
}

for (const field of form.querySelectorAll('[required]')) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!send || send.disabled) return;
  const brief = readBrief();
  if (!brief) return;

  send.disabled = true;
  feedback.textContent = 'Sending your enquiry…';
  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(brief),
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    if (response.ok && result.accepted === true) {
      form.reset();
      updateFields();
      feedback.textContent = 'Your enquiry was received.';
    } else if (response.status === 422) {
      feedback.textContent = 'Check the required fields and email address, then try again.';
    } else {
      feedback.textContent = 'Delivery could not be confirmed. You can retry or use the email option.';
    }
  } catch {
    feedback.textContent = 'Delivery could not be confirmed. You can retry or use the email option.';
  } finally {
    send.disabled = false;
  }
});

download.addEventListener('click', () => {
  const brief = readBrief();
  if (!brief) return;
  const url = URL.createObjectURL(new Blob([plainText(brief)], { type: 'text/plain;charset=utf-8' }));
  const file = document.createElement('a');
  file.href = url;
  file.download = 'timra-project-brief.txt';
  file.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  feedback.textContent = 'Your brief is ready to download.';
});

draft?.addEventListener('click', () => {
  const brief = readBrief();
  if (!brief) return;
  window.location.href = 'mailto:' + form.dataset.email + '?subject=Timra%20project%20brief&body=' + encodeURIComponent(plainText(brief));
  feedback.textContent = 'Review and send the draft in your email app.';
});

for (const button of [send, download, draft]) {
  if (button) button.disabled = false;
}
