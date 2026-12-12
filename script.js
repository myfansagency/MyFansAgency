// CONFIGURAÇÕES DA AGÊNCIA

const AGENCY_EMAIL = "contato@suaagencia.com";
const WHATSAPP_NUMBER = "";

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {

  const open = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(open));

});

mainNav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});

// ANO AUTOMÁTICO

document.getElementById("year").textContent =
  new Date().getFullYear();

// MODAL DE LOGIN

const loginModal = document.getElementById("loginModal");

document.querySelectorAll("[data-open-login]").forEach(button => {

  button.addEventListener("click", () => {

    loginModal.classList.add("open");

    loginModal.setAttribute("aria-hidden", "false");

  });

});

function closeLogin() {

  loginModal.classList.remove("open");

  loginModal.setAttribute("aria-hidden", "true");

}

document.getElementById("closeLogin")
  .addEventListener("click", closeLogin);

loginModal.addEventListener("click", event => {

  if (event.target === loginModal) {
    closeLogin();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeLogin();
  }

});

// LOGIN DEMONSTRATIVO

document.getElementById("loginForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    document.getElementById("loginFeedback").textContent =
      "Área demonstrativa: configure um sistema de autenticação seguro no servidor.";

});

// FORMULÁRIO DE INTERESSE

document.getElementById("applicationForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const age = Number(data.get("age"));

    const feedback =
      document.getElementById("applicationFeedback");

    if (age < 18) {

      feedback.textContent =
        "A agência atende exclusivamente pessoas maiores de 18 anos.";

      return;

    }

    feedback.textContent =
      "Formulário validado nesta demonstração. Para receber inscrições, conecte-o a um backend ou serviço de formulários.";

    event.currentTarget.reset();

});

// AVISO DE MAIORIDADE

const ageNotice = document.getElementById("ageNotice");

if (!sessionStorage.getItem("agencyAgeConfirmed")) {

  ageNotice.classList.add("open");

}

// CONFIRMAR IDADE

document.getElementById("confirmAge")
  .addEventListener("click", () => {

    sessionStorage.setItem("agencyAgeConfirmed", "yes");

    ageNotice.classList.remove("open");

});

// SAÍDA PARA MENORES

document.getElementById("leaveSite")
  .addEventListener("click", () => {

    document.querySelector(".age-box").innerHTML = `
      <h2>Acesso não autorizado.</h2>
      <p>Este site é destinado exclusivamente a maiores de 18 anos.</p>
    `;

});
