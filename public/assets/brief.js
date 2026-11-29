const form = document.querySelector('#brief-form');
const feedback = document.querySelector('#brief-feedback');

function getBrief() {
  const task = form.elements.task;
  task.setCustomValidity(task.value.trim() ? '' : 'Describe the task you want to fix.');
  if (!form.reportValidity()) return null;
  const values = new FormData(form);
  return [
    'Timra workflow brief',
    '',
    'Recurring task: ' + String(values.get('task')).trim(),
    'Market: ' + values.get('region'),
    'Frequency: ' + (String(values.get('frequency')).trim() || 'To discuss'),
    'Tools: ' + (String(values.get('tools')).trim() || 'To discuss'),
  ].join('\n');
}

form.elements.task.addEventListener('input', () => form.elements.task.setCustomValidity(''));
form.addEventListener('submit', (event) => event.preventDefault());

document.querySelector('#download-brief').addEventListener('click', () => {
  const brief = getBrief();
  if (!brief) return;
  const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
  const download = document.createElement('a');
  download.href = url;
  download.download = 'timra-workflow-brief.txt';
  download.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  feedback.textContent = 'Your brief is ready to download.';
});

document.querySelector('#email-brief')?.addEventListener('click', () => {
  const brief = getBrief();
  if (!brief) return;
  window.location.href = 'mailto:' + form.dataset.email + '?subject=Timra%20workflow%20brief&body=' + encodeURIComponent(brief);
  feedback.textContent = 'Your email app can now open the draft for you to review and send.';
});
