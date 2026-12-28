/* Principal Engineering — EN/ES translations, navigation, and theme behavior */
(function () {
  "use strict";

  var I18N = {
    en: {
      "doc.title": "Principal Engineering — Principal software & systems architecture",
      "a11y.skip": "Skip to content",
      "brand.home": "Principal Engineering — home",
      "nav.services": "Services",
      "nav.experience": "Experience",
      "nav.about": "About",
      "nav.contact": "Get in touch",
      "nav.cta": "Get in touch",
      "nav.mainLabel": "Main navigation",
      "nav.footerLabel": "Footer",
      "theme.toDark": "Switch to dark mode",
      "theme.toLight": "Switch to light mode",
      "social.linkedin": "LinkedIn profile",
      "lang.label": "Language",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "hero.eyebrow": "Principal software & systems architecture",
      "hero.title": "Principal engineering for mission-critical systems.",
      "hero.sub": "I design, scale, and operate distributed platforms—from architecture to production, with direct access to the engineer doing the work.",
      "hero.cta1": "Discuss your project",
      "hero.cta2": "Explore services",
      "hero.p1": "25+ years of experience",
      "hero.p2": "Distributed systems & cloud",
      "hero.p3": "Technical leadership",
      "panel.aria": "Credentials: 25+ years of experience, 500 TB/day ingestion, and 90+ regions",
      "panel.week": "credentials",
      "panel.years": "25+ years",
      "panel.tbday": "500 TB/day",
      "panel.regionsCount": "90+ regions",
      "panel.experience": "experience",
      "panel.ingestion": "ingestion",
      "panel.regions": "global reach",
      "panel.currentRole": "current role",
      "stack.label": "Technologies",
      "services.eyebrow": "Services",
      "services.title": "Architecture, platforms, and leadership.",
      "services.sub": "I help teams build and operate complex systems without losing sight of the people who run them.",
      "svc1.title": "Distributed systems & event streaming",
      "svc1.desc": "I design low-latency, high-throughput platforms with Kafka, Scala, and reactive systems.",
      "svc1.f1": "Architecture and scalability reviews",
      "svc1.f2": "Event-driven design and migrations",
      "svc1.f3": "Reliability and observability",
      "svc2.title": "Cloud & platform engineering",
      "svc2.desc": "I build cloud-native platforms and declarative infrastructure that teams can operate.",
      "svc2.f1": "Kubernetes and GitOps",
      "svc2.f2": "AWS, GCP, and OCI",
      "svc2.f3": "Nix and reproducible environments",
      "svc3.title": "Technical leadership",
      "svc3.desc": "I lead cross-functional teams and make complex architecture decisions clear.",
      "svc3.f1": "Architecture direction and coaching",
      "svc3.f2": "Cross-functional alignment",
      "svc3.f3": "Engineering enablement",
      "svc4.title": "AI & data infrastructure",
      "svc4.desc": "I apply AI and data engineering pragmatically, including local inference and evaluation.",
      "svc4.f1": "LLM inference and workflows",
      "svc4.f2": "Data pipelines and analytics",
      "svc4.f3": "Monitoring and cost control",
      "process.eyebrow": "How I work",
      "process.title": "A clear path from architecture to operation.",
      "process.sub": "I keep the scope explicit, the feedback frequent, and the handover practical.",
      "step1.title": "Architecture review",
      "step1.desc": "Understand the systems, constraints, and risks before changing course.",
      "step2.title": "Focused proposal",
      "step2.desc": "Agree on deliverables, timeline, and success criteria.",
      "step3.title": "Delivery partnership",
      "step3.desc": "Work in short feedback loops with working software and direct communication.",
      "step4.title": "Handover & support",
      "step4.desc": "Leave documentation, runbooks, and a team ready to operate.",
      "exp.eyebrow": "Experience",
      "exp.title": "25+ years building systems that matter.",
      "exp.sub": "I lead architecture for mission-critical distributed platforms, with a focus on reliability, scale, and operational excellence.",
      "exp.s1": "years of experience",
      "exp.s2": "TB/day ingestion",
      "exp.s3": "regions supported",
      "exp.now": "Present",
      "exp.r1t": "Lead Principal Engineer",
      "exp.r1d": "Cloud SaaS Security & Telemetry: end-to-end architecture for a platform processing 500 TB/day across 90+ regions.",
      "exp.r2t": "Staff Site Reliability Engineer",
      "exp.r2d": "Google Cloud Platform: led global cloud bootstrapping architecture and engineering enablement.",
      "exp.r3t": "Principal Software Engineer",
      "exp.r3d": "Led the Customer Data Platform monolith-to-microservices migration and the Scala Guild.",
      "exp.eduLabel": "Education",
      "exp.eduTitle": "MSc in Mechanical Engineering",
      "about.eyebrow": "About",
      "about.title": "You work directly with me.",
      "about.sub": "Principal Engineering is a solo practice built around senior architecture, hands-on delivery, and clear technical leadership.",
      "about.role": "Founder & Principal Software & Systems Architect",
      "about.bio": "I have 25+ years of experience designing, scaling, and rescuing mission-critical distributed platforms. Currently I lead end-to-end architecture for Oracle Cloud’s global SaaS security telemetry platform.",
      "about.linkedin": "LinkedIn",
      "about.cv": "Download CV",
      "contact.eyebrow": "Get in touch",
      "contact.title": "Tell me about your platform.",
      "contact.sub": "Email me directly to discuss architecture, delivery, or technical leadership.",
      "contact.linkedin": "LinkedIn",
      "contact.location": "Remote · IE / UK / EU",
      "footer.rights": "© 2026 Principal Engineering. All rights reserved."
    },
    es: {
      "doc.title": "Principal Engineering — Arquitectura principal de software y sistemas",
      "a11y.skip": "Saltar al contenido",
      "brand.home": "Principal Engineering — inicio",
      "nav.services": "Servicios",
      "nav.experience": "Experiencia",
      "nav.about": "Sobre mí",
      "nav.contact": "Contacto",
      "nav.cta": "Hablemos",
      "nav.mainLabel": "Navegación principal",
      "nav.footerLabel": "Pie de página",
      "theme.toDark": "Cambiar a modo oscuro",
      "theme.toLight": "Cambiar a modo claro",
      "social.linkedin": "Perfil de LinkedIn",
      "lang.label": "Idioma",
      "menu.open": "Abrir menú",
      "menu.close": "Cerrar menú",
      "hero.eyebrow": "Arquitectura principal de software y sistemas",
      "hero.title": "Ingeniería principal para sistemas críticos.",
      "hero.sub": "Diseño, escalo y opero plataformas distribuidas —de la arquitectura a producción—, con acceso directo al ingeniero que realiza el trabajo.",
      "hero.cta1": "Hablemos de tu proyecto",
      "hero.cta2": "Ver servicios",
      "hero.p1": "Más de 25 años de experiencia",
      "hero.p2": "Sistemas distribuidos y cloud",
      "hero.p3": "Liderazgo técnico",
      "panel.aria": "Credenciales: más de 25 años de experiencia, ingesta de 500 TB/día y 90+ regiones",
      "panel.week": "credenciales",
      "panel.years": "25+ años",
      "panel.tbday": "500 TB/día",
      "panel.regionsCount": "90+ regiones",
      "panel.experience": "experiencia",
      "panel.ingestion": "ingesta",
      "panel.regions": "alcance global",
      "panel.currentRole": "rol actual",
      "stack.label": "Tecnologías",
      "services.eyebrow": "Servicios",
      "services.title": "Arquitectura, plataformas y liderazgo.",
      "services.sub": "Te ayudo a construir y operar sistemas complejos sin perder de vista a las personas que los operan.",
      "svc1.title": "Sistemas distribuidos y streaming de eventos",
      "svc1.desc": "Diseño plataformas de baja latencia y alto rendimiento con Kafka, Scala y sistemas reactivos.",
      "svc1.f1": "Revisiones de arquitectura y escalabilidad",
      "svc1.f2": "Diseño basado en eventos y migraciones",
      "svc1.f3": "Fiabilidad y observabilidad",
      "svc2.title": "Ingeniería de plataformas cloud",
      "svc2.desc": "Construyo plataformas cloud-native e infraestructura declarativa que los equipos pueden operar.",
      "svc2.f1": "Kubernetes y GitOps",
      "svc2.f2": "AWS, GCP y OCI",
      "svc2.f3": "Nix y entornos reproducibles",
      "svc3.title": "Liderazgo técnico",
      "svc3.desc": "Lidero equipos multifuncionales y hago claras las decisiones de arquitectura complejas.",
      "svc3.f1": "Dirección de arquitectura y mentoría",
      "svc3.f2": "Alineación multifuncional",
      "svc3.f3": "Formación y habilitación de ingeniería",
      "svc4.title": "Infraestructura de IA y datos",
      "svc4.desc": "Aplico IA e ingeniería de datos de forma práctica, incluida la inferencia local y la evaluación.",
      "svc4.f1": "Inferencia y flujos de trabajo con LLMs",
      "svc4.f2": "Pipelines de datos y analítica",
      "svc4.f3": "Monitoreo y control de costos",
      "process.eyebrow": "Cómo trabajo",
      "process.title": "Un camino claro de la arquitectura a la operación.",
      "process.sub": "Mantengo el alcance explícito, la retroalimentación frecuente y el traspaso práctico.",
      "step1.title": "Revisión de arquitectura",
      "step1.desc": "Entiendo los sistemas, las restricciones y los riesgos antes de cambiar de rumbo.",
      "step2.title": "Propuesta centrada",
      "step2.desc": "Acordamos entregables, cronograma y criterios de éxito.",
      "step3.title": "Colaboración en la entrega",
      "step3.desc": "Trabajamos en ciclos cortos con software funcional y comunicación directa.",
      "step4.title": "Traspaso y soporte",
      "step4.desc": "Dejo documentación, manuales y un equipo preparado para operar.",
      "exp.eyebrow": "Experiencia",
      "exp.title": "Más de 25 años construyendo sistemas que importan.",
      "exp.sub": "Lidero la arquitectura de plataformas distribuidas críticas para la misión, con foco en fiabilidad, escala y excelencia operativa.",
      "exp.s1": "años de experiencia",
      "exp.s2": "TB/día de ingesta",
      "exp.s3": "regiones atendidas",
      "exp.now": "Actualidad",
      "exp.r1t": "Ingeniero Principal Líder",
      "exp.r1d": "Seguridad y telemetría de SaaS cloud: arquitectura integral de una plataforma que procesa 500 TB/día en más de 90 regiones.",
      "exp.r2t": "Ingeniero Staff de Fiabilidad del Sitio",
      "exp.r2d": "Google Cloud Platform: lideré la arquitectura de arranque cloud global y la formación de ingeniería.",
      "exp.r3t": "Ingeniero de Software Principal",
      "exp.r3d": "Lideré la migración de monolito a microservicios de Customer Data Platform y el Scala Guild.",
      "exp.eduLabel": "Formación",
      "exp.eduTitle": "Máster en Ingeniería Mecánica",
      "about.eyebrow": "Sobre mí",
      "about.title": "Trabajas directamente conmigo.",
      "about.sub": "Principal Engineering es una práctica individual basada en arquitectura senior, entrega práctica y liderazgo técnico claro.",
      "about.role": "Fundador e Ingeniero Principal de Software y Sistemas",
      "about.bio": "Tengo más de 25 años de experiencia diseñando, escalando y recuperando plataformas distribuidas críticas para la misión. Actualmente lidero la arquitectura integral de la plataforma global de telemetría de seguridad SaaS de Oracle Cloud.",
      "about.linkedin": "LinkedIn",
      "about.cv": "Descargar CV",
      "contact.eyebrow": "Contacto",
      "contact.title": "Cuéntame sobre tu plataforma.",
      "contact.sub": "Escríbeme directamente para hablar de arquitectura, entrega o liderazgo técnico.",
      "contact.linkedin": "LinkedIn",
      "contact.location": "Remoto · IE / UK / UE",
      "footer.rights": "© 2026 Principal Engineering. Todos los derechos reservados."
    }
  };

  var LANG_KEY = "pe-lang";
  var lang = "en";
  try {
    var saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "es") lang = saved;
  } catch (e) { /* storage unavailable */ }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function updateThemeLabel() {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    var dark = document.documentElement.dataset.theme === "dark";
    var key = dark ? "theme.toLight" : "theme.toDark";
    button.setAttribute("data-i18n-aria", key);
    button.setAttribute("aria-label", t(key));
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t("doc.title");
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    var labels = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < labels.length; j++) labels[j].setAttribute("aria-label", t(labels[j].getAttribute("data-i18n-aria")));
    var buttons = document.querySelectorAll(".lang-toggle button");
    for (var k = 0; k < buttons.length; k++) buttons[k].setAttribute("aria-pressed", String(buttons[k].dataset.lang === lang));
    updateThemeLabel();
  }

  var langButtons = document.querySelectorAll(".lang-toggle button");
  for (var b = 0; b < langButtons.length; b++) {
    langButtons[b].addEventListener("click", function () { setLang(this.dataset.lang); });
  }

  function setLang(next) {
    if (next !== "en" && next !== "es") return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    applyLang();
  }

  var themeButton = document.getElementById("theme-toggle");
  function setTheme(next) {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("pe-theme", next); } catch (e) { /* ignore */ }
    updateThemeLabel();
  }
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  var burger = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  function closeMenu() {
    navLinks.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("data-i18n-aria", "menu.open");
    burger.setAttribute("aria-label", t("menu.open"));
  }
  function openMenu() {
    navLinks.hidden = false;
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("data-i18n-aria", "menu.close");
    burger.setAttribute("aria-label", t("menu.close"));
  }
  if (window.matchMedia("(max-width: 767px)").matches) closeMenu();
  burger.addEventListener("click", function () { if (navLinks.hidden) openMenu(); else closeMenu(); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !navLinks.hidden && window.matchMedia("(max-width: 767px)").matches) {
      closeMenu();
      burger.focus();
    }
  });
  var navAnchors = navLinks.querySelectorAll("a");
  for (var n = 0; n < navAnchors.length; n++) {
    navAnchors[n].addEventListener("click", function () {
      if (window.matchMedia("(max-width: 767px)").matches) closeMenu();
    });
  }
  window.addEventListener("resize", function () {
    if (!window.matchMedia("(max-width: 767px)").matches) {
      navLinks.hidden = false;
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("data-i18n-aria", "menu.open");
      burger.setAttribute("aria-label", t("menu.open"));
    } else if (burger.getAttribute("aria-expanded") === "false") {
      navLinks.hidden = true;
    }
  });

  applyLang();
})();
