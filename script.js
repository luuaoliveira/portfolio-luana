// BOTÃO SCROLL //

const scrollBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add("show");
  } else {
    scrollBtn.classList.remove("show");
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// EMAILJS FORMULÁRIO FUNCIONAL //

emailjs.init("NDEkoN6bLFlUSdM11");

document.getElementById("contactForm").addEventListener("submit", function event (event){
  event.preventDefault();

  const formData = {
    name:document.getElementById("name").value,
    email:document.getElementById("email").value,
    message:document.getElementById("message").value
  }
  

  const serviceID = "service_h8p12di";
  const templateID = "template_h8ek6tu";
  const submitButton = document.getElementById("submit-button");
  submitButton.textContent = "Enviando...";
  submitButton.disabled = true;

  emailjs.send(serviceID,templateID, formData)
    .then(() => {
      Toastify({
       text: "Enviado com sucesso",
       style: {
        background: "#28a745",
        color: "#f4f4f4"
       },
       duration: 3000
       }).showToast();

       document.getElementById("contactForm").reset();
      })  

    .catch((error) => {
      Toastify({
       text: "Erro ao enviar",
       style: {
        background: "#dc3545",
        color: "#f4f4f4"
       },
       duration: 3000
       }).showToast();
    })
    .finally(() => {
      submitButton.textContent = "Enviar Mensagem";
      submitButton.disabled = false;
    })

  
});

// MENU HAMBÚRGUER //

const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

const navLinks = document.querySelectorAll(".nav-list a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});


// ===============================
// TRADUÇÃO PORTUGUÊS / INGLÊS
// ===============================

const langBtn = document.getElementById("language-toggle");

// Lê o idioma atual a partir do cookie do Google
let currentLang = document.cookie.includes("googtrans=/pt/en") ? "en" : "pt";

// Ajusta o botão e o <html> ao carregar a página
langBtn.dataset.label = currentLang === "pt" ? "EN" : "BR";
document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";

// O Google chama essa função quando o widget carrega
function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    {
      pageLanguage: "pt",
      includedLanguages: "en,pt",
      autoDisplay: false,
    },
    "google_translate_element"
  );
}

function setLanguage(lang) {
  const host = location.hostname;
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT";

  if (lang === "en") {
    document.cookie = "googtrans=/pt/en; path=/";
    document.cookie = `googtrans=/pt/en; path=/; domain=${host}`;
  } else {
    // apaga o cookie em todas as variações possíveis
    document.cookie = `googtrans=; ${expired}; path=/`;
    document.cookie = `googtrans=; ${expired}; path=/; domain=${host}`;
    document.cookie = `googtrans=; ${expired}; path=/; domain=.${host}`;
  }

  location.reload();
}

langBtn.addEventListener("click", () => {
  setLanguage(currentLang === "pt" ? "en" : "pt");
});


// =====================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// =====================================

// Elementos que receberão animação
function addReveal(selector, stagger = false) {

    const elements = document.querySelectorAll(selector);

    elements.forEach((element, index) => {

        element.classList.add("reveal");

        // Pequeno atraso entre os cards
        if (stagger) {
            element.style.setProperty(
                "--reveal-delay",
                `${index * 100}ms`
            );
        }

    });

}

// Títulos e elementos das seções
addReveal(".about-left");
addReveal(".about-right");

addReveal("#servicos h2");
addReveal(".service-card", true);

addReveal("#skills h2");
addReveal(".skill-item", true);

addReveal("#projetos h2");
addReveal(".project-card", true);

addReveal(".contact-header");
addReveal(".contact-info");
addReveal(".contact-form");

// Observador de entrada na tela
if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                // Não repetir a animação ao voltar
                obs.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });

} else {

    // Fallback para navegadores antigos
    document.querySelectorAll(".reveal").forEach(element => {
        element.classList.add("visible");
    });

}
