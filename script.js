const config = window.BINARY_CONFIG || {};

const officialUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch { return null; }
};

const academyUrl = officialUrl(config.academyUrl);
if (academyUrl) {
  document.querySelectorAll('[data-destination="academy"]').forEach((link) => {
    link.href = academyUrl;
    link.innerHTML = 'Ir a <span class="academy-wordmark"><span class="binary-lettering">BINARY</span> <span class="academy-lettering">Academy</span></span>';
  });
  document.querySelectorAll('[data-fallback="academy"]').forEach((note) => {
    note.textContent = 'Accedé a la propuesta oficial en ClassesUp.';
  });
}

const academyAnchors = new Set(['#recorrido', '#criterio', '#academy', '#experiencia', '#profesionales', '#acceso', '#preguntas']);
if (document.body.classList.contains('institutional') && academyAnchors.has(window.location.hash)) {
  window.location.replace('/academy/' + window.location.hash);
}

const profiles = (config.professionals || []).filter((profile) => profile.name && profile.title && profile.institution && profile.specialization && profile.experience);
const profileContainer = document.querySelector('#professional-profiles');
if (profiles.length && profileContainer) {
  profileContainer.replaceChildren();
  profiles.forEach((profile) => {
    const article = document.createElement('article');
    article.className = 'profile';
    const name = document.createElement('h4');
    name.textContent = profile.name;
    article.append(name);
    const list = document.createElement('dl');
    list.className = 'credential-fields';
    [['Título', profile.title], ['Institución', profile.institution], ['Especialización', profile.specialization], ['Experiencia profesional', profile.experience]].forEach(([label, value]) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      row.append(term, description);
      list.append(row);
    });
    article.append(list);
    const credentialUrl = officialUrl(profile.credentialUrl);
    if (credentialUrl) {
      const link = document.createElement('a');
      link.href = credentialUrl;
      link.textContent = 'Ver credenciales y antecedentes';
      link.className = 'text-link';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      article.append(link);
    }
    profileContainer.append(article);
  });
}

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navegacion');
const mobile = window.matchMedia('(max-width: 740px)');
function toggleNavigation(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menuButton.hidden = false;
menuButton.addEventListener('click', () => toggleNavigation(!navigation.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!menuButton.contains(event.target)) toggleNavigation(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggleNavigation(false);
    menuButton.focus();
  }
});
mobile.addEventListener('change', () => toggleNavigation(false));

const brandStage = document.querySelector('.brand-stage');
if (brandStage && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    brandStage.classList.toggle('in-view', entry.isIntersecting);
  }, { threshold: 0.28 });
  observer.observe(brandStage);
}

const pointerMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
if (brandStage) {
  function restSignature() {
    brandStage.style.removeProperty('--tilt-x');
    brandStage.style.removeProperty('--tilt-y');
    brandStage.style.removeProperty('--light-x');
    brandStage.style.removeProperty('--light-y');
  }
  brandStage.addEventListener('pointermove', (event) => {
    if (!pointerMotion.matches || event.pointerType === 'touch') return;
    const bounds = brandStage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    brandStage.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
    brandStage.style.setProperty('--tilt-y', `${(x - 0.5) * 12}deg`);
    brandStage.style.setProperty('--light-x', `${x * 100}%`);
    brandStage.style.setProperty('--light-y', `${y * 100}%`);
  }, { passive: true });
  brandStage.addEventListener('pointerleave', restSignature);
  pointerMotion.addEventListener('change', restSignature);
}
