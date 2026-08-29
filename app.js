const dialog = document.querySelector('#logDialog');
const openLog = document.querySelector('#openLog');
const logForm = document.querySelector('#logForm');
const activityList = document.querySelector('#activityList');

openLog.addEventListener('click', () => dialog.showModal());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

logForm.addEventListener('submit', (event) => {
  if (event.submitter?.value !== 'save') return;
  event.preventDefault();
  dialog.close();
  openLog.innerHTML = '<span>✓</span> Activity logged';
  openLog.style.background = '#6d916e';
  window.setTimeout(() => {
    openLog.innerHTML = '<span>＋</span> Log field activity';
    openLog.style.background = '';
  }, 2400);
});

document.querySelectorAll('.task input').forEach((input) => {
  input.addEventListener('change', () => {
    input.closest('.task').querySelector('strong').style.textDecoration = input.checked ? 'line-through' : '';
    input.closest('.task').querySelector('strong').style.color = input.checked ? '#a4ada2' : '';
  });
});
logForm.addEventListener('submit', (event) => {
    event.preventDefault();
    dialog.close();
});
logForm.addEventListener('submit', (event) => {
    if (event.submitter?.value !== 'save') return;

    event.preventDefault();

    const selects = logForm.querySelectorAll('select');
    const activity = selects[0].value;
    const crop = selects[1].value;
    const note = logForm.querySelector('textarea').value;

    const item = document.createElement('div');
    item.innerHTML = `<strong>${activity}</strong> — ${crop}<p>${note}</p>`;

    activityList.appendChild(item);

    dialog.close();
    logForm.reset();
});