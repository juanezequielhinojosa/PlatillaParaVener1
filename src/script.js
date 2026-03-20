// Initialize Lucide icons
lucide.createIcons();

// Navbar Scroll Effect
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

//menu
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const navLinks = document.querySelector(".nav-links");
const navLinksItems = document.querySelectorAll(".nav-link");

mobileMenuBtn.addEventListener("click", () => {
  const isActive = navLinks.classList.toggle("active");

  document.body.style.overflow = isActive ? "hidden" : "";

  mobileMenuBtn.innerHTML = `<i data-lucide="${isActive ? "x" : "menu"}"></i>`;
  lucide.createIcons();
});

// Close menu when clicking a link
navLinksItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("active");
    document.body.style.overflow = "";

    mobileMenuBtn.innerHTML = `<i data-lucide="menu"></i>`;
    lucide.createIcons();
  });
});

// Hero Fade Slider
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

setInterval(nextSlide, 5000);

// Form Submission (Mock)
const contactForm = document.getElementById("lawyer-contact-form");

contactForm.addEventListener("submit", () => {
  const btn = contactForm.querySelector("button");

  btn.textContent = "Enviando...";
  btn.disabled = true;
});

// Simple Scroll Reveal
const observerOptions = {
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "all 1s ease-out";
  observer.observe(section);
});

// Internationalization
const translations = {
  es: {
    "nav-home": "Inicio",
    "nav-services": "Servicios",
    "nav-history": "Historia",
    "nav-contact": "Contacto",

    "hero-title": "Defensa legal con resultados concretos.",
    "hero-desc":
      "Más de 20 años resolviendo casos complejos con estrategia, claridad y compromiso total con nuestros clientes.",
    "hero-btn": "Solicitar Consulta",

    "services-meta": "Servicios",
    "services-title": "Nuestros servicios",

    "service-1-title": "Resolución de sucesiones complejas",
    "service-1-desc":
      "Intervención especializada en procesos sucesorios dentro de Capital y Provincia, con conocimiento local y experiencia comprobada.",

    "service-2-title": "Estrategia legal personalizada",
    "service-2-desc":
      "Análisis del caso y definición de una estrategia clara, contemplando la situación familiar y legal desde el inicio.",

    "service-3-title": "Gestión integral de documentación",
    "service-3-desc":
      "Recopilación y tramitación de toda la documentación necesaria, gestionada de forma directa y sin intermediarios.",

    "service-4-title": "Seguimiento y representación profesional",
    "service-4-desc":
      "Control del expediente en cada etapa, con información clara y contacto continuo durante todo el proceso.",

    "service-5-title": "Sucesiones con inmuebles",
    "service-5-desc":
      "Orden y regularización de bienes, con preparación adecuada para una eventual venta.",

    "service-6-title": "Atención a inmobiliarias",
    "service-6-desc":
      "Canal de derivación y soporte legal para inmobiliarias en casos sucesorios complejos.",

    "history-meta": "Historia",
    "history-title": "Nuestra Trayectoria",

    "history-p1":
      "Fundado por el Dr. Alejandro Valenzuela, nuestro estudio jurídico se dedica desde hace más de 20 años a brindar soluciones legales claras, efectivas y adaptadas a cada caso.",
    "history-p2":
      "Nos especializamos en conflictos civiles, penales y corporativos, desarrollando estrategias jurídicas sólidas con un enfoque cercano, profesional y orientado a resultados.",
    "history-p3":
      "Entendemos que cada situación legal implica decisiones importantes. Por eso, acompañamos a nuestros clientes con seriedad, confidencialidad y un compromiso real en cada etapa del proceso.",

    "card-1-title": "Ejercicio profesional",
    "card-1-desc": "Desde 1992",

    "card-2-title": "Área de expertise",
    "card-2-desc": "Derechos Sucesorios<br>Derechos Reales",

    "card-3-title": "Ubicación",
    "card-3-desc": "CABA y Provincia de Buenos Aires",

    "card-4-title": "Perfil profesional",
    "card-4-desc":
      "Abogado •<br>Martillero, Corredor Público y Corredor Inmobiliario •",

    "contact-meta": "Contacto",
    "contact-title": "Hablemos de tu caso",

    "contact-loc-label": "Ubicación",
    "contact-loc-val":
      "Av. Libertador 1234, Piso 10, Oficina B<br>CABA, Argentina",

    "contact-phone-label": "Teléfono",
    "contact-email-label": "Email",

    "contact-hours-label": "Horarios",
    "contact-hours-val": "Lunes a Viernes: 09:00 - 18:00",

    "form-title": "Envíenos un mensaje",
    "form-name": "Nombre",
    "form-name-ph": "Nombre completo",

    "form-email": "Email",
    "form-email-ph": "Correo electrónico",

    "form-msg": "Mensaje",
    "form-msg-ph": "¿En qué podemos ayudarle?",

    "form-btn": "Enviar Consulta",

    "footer-desc":
      "Defensa legal de excelencia con un enfoque humano, profesional y estratégico en cada caso.",
    "footer-hours-title": "HORARIOS",
    "footer-sat": "Sábados: Consultas urgentes",
    "footer-connect": "CONECTAR",

    "footer-rights": "Todos los derechos reservados.",
    "footer-privacy": "Privacidad",
    "footer-terms": "Términos",
    "footer-cookies": "Cookies",
  },

  en: {
    "nav-home": "Home",
    "nav-services": "Services",
    "nav-history": "History",
    "nav-contact": "Contact",

    "hero-title": "Legal defense with real results.",
    "hero-desc":
      "Over 20 years solving complex cases with strategy, clarity, and full commitment to our clients.",
    "hero-btn": "Request Consultation",

    "services-meta": "Services",
    "services-title": "Our Services",

    "service-1-title": "Complex Probate Resolution",
    "service-1-desc":
      "Specialized intervention in probate processes within Capital and Province, with strong local expertise and proven experience.",

    "service-2-title": "Personalized Legal Strategy",
    "service-2-desc":
      "Case analysis and definition of a clear legal strategy, considering both family and legal aspects from the beginning.",

    "service-3-title": "Comprehensive Document Management",
    "service-3-desc":
      "Collection and processing of all required documentation, handled directly and without intermediaries.",

    "service-4-title": "Case Monitoring and Representation",
    "service-4-desc":
      "Full control of the case at every stage, with clear updates and continuous communication.",

    "service-5-title": "Probates with Real Estate",
    "service-5-desc":
      "Organization and legal regularization of assets, preparing them for potential sale.",

    "service-6-title": "Support for Real Estate Agencies",
    "service-6-desc":
      "Referral channel and legal support for real estate agencies in complex probate cases.",

    "history-meta": "History",
    "history-title": "Our History",

    "history-p1":
      "Founded by Dr. Alejandro Valenzuela, our law firm has been providing clear, effective, and tailored legal solutions for over 20 years.",
    "history-p2":
      "We specialize in civil, criminal, and corporate matters, developing solid legal strategies with a close, professional, and results-oriented approach.",
    "history-p3":
      "We understand that every legal situation involves important decisions. That is why we support our clients with seriousness, confidentiality, and real commitment at every stage.",

    "card-1-title": "Professional Practice",
    "card-1-desc": "Since 1992",

    "card-2-title": "Areas of Expertise",
    "card-2-desc": "Probate Law<br>Property Law",

    "card-3-title": "Location",
    "card-3-desc": "CABA and Buenos Aires Province",

    "card-4-title": "Professional Profile",
    "card-4-desc":
      "Lawyer •<br>Auctioneer, Public Broker and Real Estate Broker •",

    "contact-meta": "Contact",
    "contact-title": "Let’s Talk About Your Case",

    "contact-loc-label": "Location",
    "contact-loc-val":
      "Av. Libertador 1234, 10th Floor, Office B<br>CABA, Argentina",

    "contact-phone-label": "Phone",
    "contact-email-label": "Email",

    "contact-hours-label": "Hours",
    "contact-hours-val": "Monday to Friday: 09:00 - 18:00",

    "form-title": "Send us a message",
    "form-name": "Name",
    "form-name-ph": "Full Name",

    "form-email": "Email",
    "form-email-ph": "Email Address",

    "form-msg": "Message",
    "form-msg-ph": "How can we help you?",

    "form-btn": "Send Inquiry",

    "footer-desc":
      "High-quality legal defense with a human, professional, and strategic approach in every case.",
    "footer-hours-title": "HOURS",
    "footer-sat": "Saturdays: Urgent consultations",
    "footer-connect": "CONNECT",

    "footer-rights": "All rights reserved.",
    "footer-privacy": "Privacy",
    "footer-terms": "Terms",
    "footer-cookies": "Cookies",
  },
};

let currentLang = "es";
const langToggle = document.getElementById("lang-toggle");

function updateLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  langToggle.textContent = lang === "es" ? "EN" : "ES";
  document.documentElement.lang = lang;

  // Re-initialize Lucide icons as some might be in translated content
  lucide.createIcons();
}

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  updateLanguage(currentLang);
});
