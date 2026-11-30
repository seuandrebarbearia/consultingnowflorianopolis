'use strict';

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('#menu-toggle');
const mobileMenu = document.querySelector('#mobile-navigation');
const desktopLayout = window.matchMedia('(min-width: 72rem)');

function setMenuOpen(open) {
  mobileMenu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

menuButton.addEventListener('click', () => setMenuOpen(mobileMenu.hidden));
mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});
desktopLayout.addEventListener('change', () => setMenuOpen(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const methodDialog = document.querySelector('#method-dialog');
const methodTrigger = document.querySelector('#method-trigger');

methodTrigger.addEventListener('click', (event) => {
  if (typeof methodDialog.showModal !== 'function') return;
  event.preventDefault();
  methodDialog.showModal();
});
methodDialog.addEventListener('click', (event) => {
  if (event.target === methodDialog) methodDialog.close();
});

const contactForm = document.querySelector('#contact-form');
const whatsappLink = document.querySelector('#contact-whatsapp');
const contactResult = document.querySelector('#contact-result');
const whatsappContact = whatsappLink.href;

contactForm.elements.namedItem('prepare').disabled = false;
contactForm.addEventListener('input', () => {
  contactResult.hidden = true;
  whatsappLink.href = whatsappContact;
});
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const details = new FormData(contactForm);
  const getValue = (field) => details.get(field).trim();
  const message = [
    'Olá! Gostaria de conversar com a Consulting Now Florianópolis sobre uma consultoria para a minha empresa.',
    '',
    'Nome: ' + getValue('nome'),
    'Empresa: ' + getValue('empresa'),
    'Telefone: ' + getValue('telefone'),
    'E-mail: ' + getValue('email'),
    'Setor: ' + getValue('setor'),
  ];

  const challenge = getValue('desafio');
  if (challenge) message.push('Principal desafio: ' + challenge);

  const contactUrl = new URL(whatsappContact);
  contactUrl.searchParams.set('text', message.join('\n'));
  whatsappLink.href = contactUrl.href;
  contactResult.hidden = false;
  whatsappLink.focus();
});
