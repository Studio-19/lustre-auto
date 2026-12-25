const form = document.querySelector('form');
const service = document.querySelector('#service');
const result = document.querySelector('#result');
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
    result.textContent = '';
  });
});
form.addEventListener('input', () => { result.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const vehicle = document.querySelector('#vehicle').value.trim();
  const note = document.querySelector('#note').value.trim();
  if (!vehicle) { document.querySelector('#vehicle').focus(); return; }
  result.textContent = 'Brouillon à copier\n\nBonjour Lustre Auto, je vous contacte pour mon véhicule (' + vehicle + '). ' +
    (service.selectedIndex === 0 ? 'Je souhaiterais un conseil.' : 'La prestation qui m’intéresse est « ' + service.value + ' ».') +
    ' Pourriez-vous m’indiquer votre tarif et vos disponibilités ? ' + note;
});
