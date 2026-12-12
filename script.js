
// MENU PARA CELULAR

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Fechar menu' : 'Abrir menu'
  );

  menuToggle.textContent = isOpen ? '×' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    menuToggle.textContent = '☰';
  });
});

// ANO AUTOMÁTICO

document.getElementById('year').textContent =
  new Date().getFullYear();

// MODAL DE LOGIN

const loginModal = document.getElementById('loginModal');
const closeLoginButton = document.getElementById('closeLogin');

function openLogin() {
  loginModal.classList.add('open');
  loginModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeLogin() {
  loginModal.classList.remove('open');
  loginModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('[data-open-login]').forEach(button => {
  button.addEventListener('click', openLogin);
});

closeLoginButton.addEventListener('click', closeLogin);

loginModal.addEventListener('click', event => {
  if (event.target === loginModal) {
    closeLogin();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLogin();
  }
});

// LOGIN DEMONSTRATIVO

document.getElementById('loginForm').addEventListener('submit', event => {
  event.preventDefault();

  document.getElementById('loginFeedback').textContent =
    'Esta é somente a interface visual. Para liberar o acesso, é necessário configurar autenticação segura no servidor.';
});

// FORMULÁRIO DE INTERESSE

document.getElementById('applicationForm').addEventListener('submit', event => {
  event.preventDefault();

  const form = event.currentTarget;
  const age = Number(new FormData(form).get('age'));
  const feedback = document.getElementById('applicationFeedback');

  if (!Number.isFinite(age) || age < 18) {
    feedback.textContent =
      'A inscrição é destinada exclusivamente a pessoas maiores de 18 anos.';
    return;
  }

  feedback.textContent =
    'Dados validados neste navegador. Para receber inscrições, conecte o formulário a um serviço seguro.';
});
