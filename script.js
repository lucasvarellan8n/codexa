const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section[id], footer[id]');
const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const formMessage = document.getElementById('formMessage');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navAnchors.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const setActiveLink = () => {
  let currentSection = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navAnchors.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
  });
};

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = newsletterEmail.value.trim();

    if (!email || !email.includes('@') || !email.includes('.')) {
      formMessage.textContent = 'Digite um e-mail válido para continuar.';
      return;
    }

    formMessage.textContent = 'Cadastro realizado com sucesso. Em um projeto real, isso pode integrar com sua ferramenta de e-mail.';
    newsletterForm.reset();
  });
}


// PORTFÓLIO IMERSIVO - STACK SCROLL
const portfolioStackSection = document.getElementById('portfolio-imersivo');
const portfolioStackWindows = document.querySelectorAll('.portfolio-stack-window');
const portfolioStackCurrent = document.getElementById('stackCurrent');

const clampStackValue = (value, min, max) => Math.min(Math.max(value, min), max);

const updatePortfolioStack = () => {
  if (!portfolioStackSection || !portfolioStackWindows.length) return;

  if (window.innerWidth <= 860) {
    portfolioStackWindows.forEach((item) => {
      item.style.transform = '';
      item.style.opacity = '';
      item.style.filter = '';
      item.style.zIndex = '';
    });
    return;
  }

  const rect = portfolioStackSection.getBoundingClientRect();
  const scrollable = portfolioStackSection.offsetHeight - window.innerHeight;
  const progress = clampStackValue(-rect.top / scrollable, 0, 1);
  const activeFloat = progress * (portfolioStackWindows.length - 1);
  const activeIndex = Math.round(activeFloat);

  if (portfolioStackCurrent) {
    portfolioStackCurrent.textContent = String(activeIndex + 1).padStart(2, '0');
  }

  portfolioStackWindows.forEach((item, index) => {
    const distance = index - activeFloat;
    const absDistance = Math.abs(distance);
    const translateY = distance * 92;
    const translateZ = -absDistance * 150;
    const rotateX = -9 + distance * -1.5;
    const scale = 1 - absDistance * 0.035;
    const opacity = clampStackValue(1 - absDistance * 0.1, 0.25, 1);
    const blur = Math.min(absDistance * 1.2, 4);

    item.style.transform = `translate(-50%, -50%) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`;
    item.style.opacity = opacity;
    item.style.filter = `blur(${blur}px)`;
    item.style.zIndex = String(100 - Math.round(absDistance * 10));
  });
};

window.addEventListener('scroll', updatePortfolioStack, { passive: true });
window.addEventListener('resize', updatePortfolioStack);
window.addEventListener('load', updatePortfolioStack);
updatePortfolioStack();
