const views = {
  streamlines: {
    alt: 'Streamlines loop around two counter-rotating vortices. The brightest area lies between their centers.',
    legend: 'Relative speed'
  },
  vorticity: {
    alt: 'Signed vorticity is negative in the amber vortex on the left and positive in the turquoise vortex on the right.',
    legend: 'Signed vorticity'
  }
};

const controls = document.querySelector('.modes');
const field = document.querySelector('#field-image');
const legend = document.querySelector('#legend');
const buttons = controls.querySelectorAll('button');

controls.hidden = false;
controls.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  const view = selected.dataset.view;
  field.src = 'assets/' + view + '.webp';
  field.alt = views[view].alt;
  legend.firstChild.textContent = views[view].legend;
  legend.classList.toggle('signed', view === 'vorticity');
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
});
