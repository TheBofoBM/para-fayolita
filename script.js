const button = document.querySelector('#open-surprise');
const label = document.querySelector('#button-label');
const surprise = document.querySelector('#surprise');
const stage = document.querySelector('#flower-stage');
const status = document.querySelector('#surprise-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

button.addEventListener('click', () => {
  surprise.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  label.textContent = 'Volver a dibujar';
  stage.classList.remove('blooming');
  // Reinicia la animación también al abrir la sorpresa otra vez.
  void stage.offsetWidth;
  stage.classList.add('blooming');
  status.textContent = 'Un lirio rosa para ti. apenas te conozco pero es con cariño para ti Fayolita';
  surprise.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
});
