document.addEventListener("DOMContentLoaded", () => {
  console.log("JS cargado correctamente 😎🔥");

  /* ===============================
     LOADER
     =============================== */
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 300);
  }, 1200);


  /* ===============================
     TOGGLE MODO OSCURO / CLARO
     =============================== */
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("theme-dark");
    body.classList.toggle("theme-light");
  });


  /* ===============================
     TRADUCCIÓN ES ↔ EN
     =============================== */
  const langToggle = document.getElementById("langToggle");
  let currentLang = "es";

  const translations = {
    es: {
      "brand-sub": "Construyo mundos — tú los disfrutas.",
      "nav_perfil": "Perfil",
      "nav_servicios": "Servicios",
      "nav_catalogo": "Catálogo",
      "nav_proyectos": "Proyectos",
      "nav_precios": "Precios",
      "nav_testimonios": "Testimonios",
      "nav_extras": "Extras",
      "nav_contacto": "Contacto",
      "btn_hire": "Contratar",

      "perfil_title": "No diseño mapas… diseño experiencias.",
      "perfil_sub": "Soy THEKING — builder, developer y productor de servidores Minecraft.",
      "perfil_bio_title": "Mini-bio",
      "perfil_bio_text": "Con más de 5 años de experiencia, he entregado mapas, sistemas y servidores para comunidades competitivas y privadas.",
      "perfil_contact_title": "Contacto rápido",
      "perfil_stack_title": "Stack & herramientas",
      "perfil_especialidades_title": "Especialidades",
      "perfil_stats_title": "Stats",

      "servicios_title": "Servicios Profesionales",
      "servicios_sub": "Trabajo cada proyecto con precisión, estética y optimización.",
      "servicios_builds_title": "Construcción (Builds)",
      "servicios_builds_1": "Mapas temáticos, lobbys, arenas.",
      "servicios_builds_2": "Skyblock, prisons, pvp.",
      "servicios_builds_3": "Mapas de aventura.",
      "servicios_redstone_title": "Redstone Profesional",
      "servicios_redstone_1": "Sistemas automáticos sin pérdida de TPS.",
      "servicios_redstone_2": "Máquinas industriales.",
      "servicios_redstone_3": "Mecanismos de gran escala.",
      "servicios_comandos_title": "Comandos & Datapacks",
      "servicios_comandos_1": "Scoreboards avanzados.",
      "servicios_comandos_2": "Rangos y progresiones.",
      "servicios_comandos_3": "Eventos automáticos.",
      "servicios_backend_title": "Plugins & Backend",
      "servicios_backend_1": "Plugins personalizados.",
      "servicios_backend_2": "Configuración de servidores.",
      "servicios_backend_3": "Optimización extrema.",

      "catalogo_title": "Catálogo de Compra",
      "catalogo_sub": "Soluciones listas para entregar.",

      "catalogo_obby_title": "Obby Servers",
      "catalogo_obby_desc": "Kits, niveles, efectos, checkpoints.",
      "catalogo_500_title": "Mapas pequeños (< 500×500)",
      "catalogo_500_desc": "Lobbys, islas, arenas.",
      "catalogo_redstone_title": "Redstone Compleja",
      "catalogo_redstone_desc": "Máquinas grandes, farms masivas.",
      "catalogo_plugins_title": "Plugins Personalizados",
      "catalogo_plugins_desc": "Sistemas únicos.",
      "catalogo_maps_title": "Mapas Premium",
      "catalogo_maps_desc": "Mapas exclusivos con lore.",

      "proyectos_title": "Proyectos Destacados",
      "proyectos_sub": "Creaciones importantes sin imágenes.",
      "proyecto_1": "⚒ Lobby medieval con partículas.",
      "proyecto_2": "⚡ Máquina industrial de redstone.",
      "proyecto_3": "🏰 Isla temática con progresión.",
      "proyecto_4": "🔥 Sistema modular de quests.",

      "precios_title": "Precios",
      "precios_sub": "Dependen del tamaño y complejidad.",
      "precio_builds_title": "Builds",
      "precio_builds_text": "Desde $5 hasta $60.",
      "precio_redstone_title": "Redstone",
      "precio_redstone_text": "Corto $10 • Medio $17 • Largo $25",
      "precio_plugins_title": "Plugins",
      "precio_plugins_text": "Entre $10 y $50.",

      "testimonios_title": "Testimonios",
      "testimonios_sub": "Clientes satisfechos.",
      "test_1": "“Trabajo rápido y profesional.”",
      "test_2": "“Builds increíbles para mi servidor.”",
      "test_3": "“Redstone épica, no hay comparación.”",

      "extras_title": "Extras",
      "extra_1": "Marketing del servidor",
      "extra_2": "Scoreboards personalizados",
      "extra_3": "Efectos visuales",
      "extra_4": "Sistemas de progreso",

      "contacto_title": "Contacto",
      "contacto_sub": "Correo directo",
      "contacto_btn": "Enviar correo"
    },

    /* =====================
       INGLÉS
       ===================== */
    en: {
      "brand-sub": "I build worlds — You live in them.",
      "nav_perfil": "Profile",
      "nav_servicios": "Services",
      "nav_catalogo": "Catalog",
      "nav_proyectos": "Projects",
      "nav_precios": "Prices",
      "nav_testimonios": "Testimonials",
      "nav_extras": "Extras",
      "nav_contacto": "Contact",
      "btn_hire": "Hire Me",

      "perfil_title": "I don't build maps… I build experiences.",
      "perfil_sub": "I'm THEKING — Minecraft builder and developer.",
      "perfil_bio_title": "Bio",
      "perfil_bio_text": "With more than 5 years of experience, I create maps, systems, and full servers.",
      "perfil_contact_title": "Quick Contact",
      "perfil_stack_title": "Stack & Tools",
      "perfil_especialidades_title": "Specialties",
      "perfil_stats_title": "Stats",

      "servicios_title": "Professional Services",
      "servicios_sub": "Precision, aesthetics and optimization.",
      "servicios_builds_title": "Builds",
      "servicios_builds_1": "Themed maps, lobbies, arenas.",
      "servicios_builds_2": "Skyblock, prisons, pvp.",
      "servicios_builds_3": "Adventure maps.",
      "servicios_redstone_title": "Redstone Engineering",
      "servicios_redstone_1": "Automatic systems.",
      "servicios_redstone_2": "Industrial machines.",
      "servicios_redstone_3": "Large-scale mechanisms.",
      "servicios_comandos_title": "Commands & Datapacks",
      "servicios_comandos_1": "Advanced scoreboards.",
      "servicios_comandos_2": "Ranks and progression.",
      "servicios_comandos_3": "Automatic events.",
      "servicios_backend_title": "Backend & Plugins",
      "servicios_backend_1": "Custom plugins.",
      "servicios_backend_2": "Server configuration.",
      "servicios_backend_3": "Extreme optimization.",

      "catalogo_title": "Catalog",
      "catalogo_sub": "Ready-to-use solutions.",

      "catalogo_obby_title": "Obby Servers",
      "catalogo_obby_desc": "Kits, levels, effects, checkpoints.",
      "catalogo_500_title": "Small Maps (< 500×500)",
      "catalogo_500_desc": "Lobbies, islands, arenas.",
      "catalogo_redstone_title": "Advanced Redstone",
      "catalogo_redstone_desc": "Large machines, mega farms.",
      "catalogo_plugins_title": "Custom Plugins",
      "catalogo_plugins_desc": "Unique systems.",
      "catalogo_maps_title": "Premium Maps",
      "catalogo_maps_desc": "Exclusive maps with lore.",

      "proyectos_title": "Featured Projects",
      "proyectos_sub": "Important creations (no images).",
      "proyecto_1": "⚒ Medieval lobby with particles.",
      "proyecto_2": "⚡ Industrial redstone machine.",
      "proyecto_3": "🏰 Themed island with progression.",
      "proyecto_4": "🔥 Modular quest system.",

      "precios_title": "Prices",
      "precios_sub": "Depend on size and complexity.",
      "precio_builds_title": "Builds",
      "precio_builds_text": "$5 to $60.",
      "precio_redstone_title": "Redstone",
      "precio_redstone_text": "Short $10 • Medium $17 • Long $25",
      "precio_plugins_title": "Plugins",
      "precio_plugins_text": "$10 to $50.",

      "testimonios_title": "Testimonials",
      "testimonios_sub": "Happy clients.",
      "test_1": "“Fast and professional work.”",
      "test_2": "“Incredible builds for my server.”",
      "test_3": "“Insane redstone, unmatched.”",

      "extras_title": "Extras",
      "extra_1": "Server marketing",
      "extra_2": "Custom scoreboards",
      "extra_3": "Visual effects",
      "extra_4": "Progression systems",

      "contacto_title": "Contact",
      "contacto_sub": "Direct mail",
      "contacto_btn": "Send Email"
    }
  };

  function translatePage(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      el.innerHTML = translations[lang][key] || key;
    });
  }

  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    langToggle.textContent = currentLang === "es" ? "EN" : "ES";
    translatePage(currentLang);
  });


  /* ===============================
     MENÚ HAMBURGUESA
     =============================== */
  const mobileToggle = document.getElementById("mobileToggle");
  const navList = document.getElementById("navList");

  mobileToggle.addEventListener("click", () => {
    navList.classList.toggle("open");
  });


  /* ===============================
     SCROLL SUAVE
     =============================== */
  const navLinks = document.querySelectorAll("a.nav-link[href^='#']");

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const id = link.getAttribute("href").substring(1);
      const target = document.getElementById(id);

      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });

      navList.classList.remove("open");
    });
  });


  /* ===============================
     LINK ACTIVO AL SCROLLEAR
     =============================== */
  function setActiveLink() {
    const scrollPos = window.scrollY + 110;

    navLinks.forEach(link => {
      const id = link.getAttribute("href").substring(1);
      const sec = document.getElementById(id);

      if (sec.offsetTop <= scrollPos && sec.offsetTop + sec.offsetHeight > scrollPos) {
        link.classList.add("active-nav-link");
      } else {
        link.classList.remove("active-nav-link");
      }
    });
  }

  window.addEventListener("scroll", setActiveLink);
  setActiveLink();


  /* ===============================
     CTA POR INACTIVIDAD
     =============================== */
  const hireBtn = document.getElementById("hirebtn");
  let idleTimer;

  function resetIdle() {
    clearTimeout(idleTimer);
    hireBtn.classList.remove("cta-attention");
    idleTimer = setTimeout(() => hireBtn.classList.add("cta-attention"), 5000);
  }

  ["mousemove", "scroll", "keypress", "click", "touchstart"].forEach(evt =>
    document.addEventListener(evt, resetIdle)
  );

  resetIdle();


  /* ===============================
     BOTONES MAIL
     =============================== */
  const mailBtn = document.getElementById("mailbtn");
  const EMAIL = "accel77@gmail.com";

  if (mailBtn) {
    mailBtn.addEventListener("click", () => {
      window.location.href = `mailto:${EMAIL}?subject=Contacto%20-%20THEKING`;
    });
  }

  if (hireBtn) {
    hireBtn.addEventListener("click", () => {
      window.location.href = `mailto:${EMAIL}?subject=Contratación%20Profesional%20-%20THEKING`;
    });
  }
});
