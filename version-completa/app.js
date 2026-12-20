/* ==========================================================================
   ESPE Homepage 1:1 Visual Recreation — Vanilla JavaScript
   ========================================================================== */

(function () {
  "use strict";

  /* -------------------- DATA CATALOGS -------------------- */
  const CAMPUS_SLIDES = [
    {
      eyebrow: "MATRIZ",
      title: "SANGOLQUÍ",
      btnText: "Explorar<br>matriz",
      tourDesc: "Recorre virtualmente la Matriz Sangolquí: laboratorios de investigación, Biblioteca Central, coliseo y campus principal en el Valle de los Chillos.",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/04/MATRIZ-SANGOLQUI-1.jpg",
    },
    {
      eyebrow: "SEDE",
      title: "LATACUNGA",
      btnText: "Explorar<br>sede",
      tourDesc: "Explora la Sede Latacunga: talleres de Mecatrónica, Automotriz, Petroquímica, Aeronáutica y campus tecnológico en Cotopaxi.",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260224143125_0062_D-scaled.jpg",
    },
    {
      eyebrow: "SEDE",
      title: "SANTO DOMINGO",
      btnText: "Explorar<br>sede",
      tourDesc: "Conoce la Sede Santo Domingo: agropecuaria, biotecnología, tecnologías de la información y modernos laboratorios en la región litoral.",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/03/DJI_20260224144746_0100_D-scaled.jpg",
    },
  ];

  const CAREERS = [
    { name: "Ingeniería de Software", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Matriz Sangolquí", duration: "9 semestres", desc: "Desarrollo de sistemas distribuidos, arquitectura de software, ciberseguridad e inteligencia artificial." },
    { name: "Tecnologías de la Información", nivel: "Grado", tipo: "Tecnología", modalidad: "En Línea", campus: "Campus Matriz Sangolquí", duration: "9 semestres", desc: "Infraestructura cloud, redes, bases de datos y gestión tecnológica 100% en línea." },
    { name: "Ingeniería Mecatrónica", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Latacunga", duration: "9 semestres", desc: "Robótica industrial, automatización avanzada, sensores y control electrónico." },
    { name: "Ingeniería en Electrónica y Automatización", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Matriz Sangolquí", duration: "9 semestres", desc: "Diseño electrónico, instrumentación, control automático y sistemas embebidos." },
    { name: "Ingeniería Civil", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Matriz Sangolquí", duration: "9 semestres", desc: "Estructuras sismorresistentes, geotecnia, hidráulica e infraestructura vial." },
    { name: "Ingeniería en Biotecnología", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Matriz Sangolquí", duration: "9 semestres", desc: "Biología molecular, biotecnología agrícola, ambiental e industrial." },
    { name: "Ingeniería Agropecuaria", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "IASA I", duration: "9 semestres", desc: "Producción sostenible, genética vegetal y animal en Hacienda El Prado." },
    { name: "Ingeniería Agropecuaria Santo Domingo", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Santo Domingo", duration: "9 semestres", desc: "Agroindustria tropical, sanidad vegetal y sostenibilidad." },
    { name: "Ingeniería Petroquímica", nivel: "Grado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Latacunga", duration: "9 semestres", desc: "Procesos industriales químicos, energía y materiales avanzados." },
    { name: "Medicina", nivel: "Grado", tipo: "Médico/a", modalidad: "Presencial", campus: "Campus Matriz Sangolquí", duration: "12 semestres", desc: "Formación clínica de excelencia con laboratorios de simulación de última generación." },
    { name: "Licenciatura en Educación Inicial", nivel: "Grado", tipo: "Licenciatura", modalidad: "En Línea", campus: "Campus Matriz Sangolquí", duration: "9 semestres", desc: "Pedagogía infantil, neurodesarrollo y didáctica digital." },
    { name: "Licenciatura en Turismo", nivel: "Grado", tipo: "Licenciatura", modalidad: "En Línea", campus: "Campus Matriz Sangolquí", duration: "8 semestres", desc: "Gestión de destinos turísticos sostenibles y emprendimiento." },
    { name: "Licenciatura en Ciencias Militares", nivel: "Grado", tipo: "Licenciatura", modalidad: "Dual", campus: "ESMIL", duration: "8 semestres", desc: "Formación integral en liderazgo, defensa nacional y gestión estratégica." },
    { name: "Licenciatura en Ciencias Navales", nivel: "Grado", tipo: "Licenciatura", modalidad: "Dual", campus: "ESMENA", duration: "8 semestres", desc: "Operaciones marítimas, navegación y liderazgo naval." },
    { name: "Licenciatura en Ciencias Aeronáuticas Militares", nivel: "Grado", tipo: "Licenciatura", modalidad: "Dual", campus: "ESMA", duration: "8 semestres", desc: "Formación técnica y táctica aeroespacial." },
    { name: "Tecnología Superior en Mecánica Aeronáutica", nivel: "Grado", tipo: "Tecnología", modalidad: "Dual", campus: "ETFA", duration: "5 semestres", desc: "Mantenimiento de aeronaves, aviónica y seguridad aérea." },
    { name: "Tecnología Superior en Ciencias Navales", nivel: "Grado", tipo: "Tecnología", modalidad: "Dual", campus: "ESSUNA", duration: "5 semestres", desc: "Especialización técnica operativa naval." },
    { name: "Maestría en Ciberseguridad", nivel: "Posgrado", tipo: "Ingeniería", modalidad: "En Línea", campus: "Campus Matriz Sangolquí", duration: "2 semestres", desc: "Defensa de infraestructuras críticas, respuesta a incidentes y análisis forense." },
    { name: "Maestría en Inteligencia Artificial", nivel: "Posgrado", tipo: "Ingeniería", modalidad: "Presencial", campus: "Campus Matriz Sangolquí", duration: "3 semestres", desc: "Machine Learning, visión por computador, NLP y ética en IA." },
  ];

  const RESEARCH_INFO = {
    portal: {
      title: "Portal de Investigación ESPE",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/11/ESPE-EdificionInvestigacion.jpg",
      body: "Centraliza la producción científica, patentes, publicaciones indexadas (Scopus y Web of Science), convocatorias de fondos y el repositorio institucional de la Universidad de las Fuerzas Armadas ESPE.",
    },
    grupos: {
      title: "Grupos de Investigación",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/04/IMG_6273-scaled-e1776805657675.webp",
      body: "Contamos con grupos acreditados en sistemas inteligentes, geodinámica interna y externa, robótica, defensa y seguridad, biotecnología, energía renovable y telecomunicaciones.",
    },
    proyectos: {
      title: "Proyectos de Investigación",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/08/lab-mec-sid9.jpg",
      body: "Más de 200 proyectos activos impulsan el desarrollo científico y tecnológico del Ecuador con aliados académicos e industriales nacionales e internacionales.",
    },
  };

  const NEWS_ITEMS = [
    {
      title: "Fortalezcamos la cooperación académica, científica y tecnológica",
      date: "17 Dic 2026",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/12/cooperacion-espe-yachay-1024x682.jpg",
      content: "Autoridades y equipos de investigación de la ESPE y Yachay Tech mantuvieron una jornada de trabajo orientada a fortalecer alianzas estratégicas para proyectos conjuntos de innovación, movilidad estudiantil y publicaciones científicas de alto impacto.",
    },
    {
      title: "La transformación digital impulsa nuevas oportunidades para la educación en Ecuador",
      date: "17 Dic 2026",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/12/agenda_educativa_digital_2026_2030-1024x683.jpg",
      content: "En el marco de la Agenda Educativa Digital 2026-2030, la ESPE participó activamente en la presentación de iniciativas orientadas a cerrar brechas digitales, fortalecer competencias docentes e integrar inteligencia artificial responsable en el aula.",
    },
    {
      title: "La enseñanza de la medicina se fortalece con innovación y aprendizaje práctico",
      date: "17 Dic 2026",
      img: "https://www.espe.edu.ec/wp-content/uploads/2026/12/simulacion_clinica_medicina-1024x768.jpg",
      content: "Los laboratorios de simulación clínica de la carrera de Medicina permiten que los estudiantes entrenen procedimientos críticos en escenarios controlados de alta fidelidad, consolidando su preparación antes de las rotaciones hospitalarias.",
    },
  ];

  const FEATURED_EVENT = {
    id: "featured",
    title: "Novena Navideña",
    type: "Encuentro",
    campus: "Campus Matriz Sangolquí",
    dateText: "diciembre 11, 2026 – diciembre 22, 2026",
    location: "Patera de la Universidad",
    img: "https://www.espe.edu.ec/wp-content/uploads/2026/12/novena_navidad_espe_prueba-1024x472.jpg",
    desc: "La Universidad de las Fuerzas Armadas ESPE invita a toda la comunidad universitaria a participar en la tradicional Novena Navideña, un espacio de encuentro, fraternidad e integración institucional.",
  };

  const UPCOMING_EVENTS = [
    {
      id: "misa-navidena",
      day: "23",
      month: "DIC",
      title: "Misa Navideña",
      type: "Encuentro",
      campus: "Campus Matriz Sangolquí",
      dateText: "23 de diciembre",
      time: "09:00 hrs.",
      location: "Coliseo Grad. Miguel Iturralde",
      desc: "Celebración eucarística institucional con la participación de autoridades, docentes, personal administrativo y estudiantes de la Matriz Sangolquí.",
    },
    {
      id: "pase-del-nino",
      day: "23",
      month: "DIC",
      title: "Pase del niño",
      type: "Encuentro",
      campus: "Campus Matriz Sangolquí",
      dateText: "23 de diciembre",
      time: "10:00 hrs.",
      location: "Coliseo Grad. Miguel Iturralde",
      desc: "Tradicional recorrido cultural y navideño por el campus universitario con comparsas, música y participación de facultades y departamentos.",
    },
    {
      id: "congreso-ia",
      day: "18",
      month: "ENE",
      title: "Congreso Internacional de IA",
      type: "Congreso",
      campus: "Campus Latacunga",
      dateText: "18 de enero",
      time: "08:30 hrs.",
      location: "Auditorio Sede Latacunga",
      desc: "Ponencias magistrales y talleres prácticos sobre inteligencia artificial aplicada a la industria, mecatrónica y energía sostenible.",
    },
    {
      id: "feria-innovacion",
      day: "04",
      month: "FEB",
      title: "Feria de Innovación y Robótica",
      type: "Feria",
      campus: "Campus Santo Domingo",
      dateText: "04 de febrero",
      time: "10:00 hrs.",
      location: "Campus Santo Domingo",
      desc: "Exposición de prototipos tecnológicos, emprendimientos estudiantiles y proyectos de vinculación con el sector productivo.",
    },
  ];

  const I18N = {
    es: {
      skip: "Saltar al contenido principal",
      top_complaints: "ATENCIÓN, QUEJAS Y<br>DENUNCIAS",
      top_admission: "ADMISIÓN",
      top_library: "BIBLIOTECA",
      top_miespe: "MI<br>ESPE",
      top_alumni: "ALUMNI",
      top_media: "MEDIOS",
      top_apply: "Postula<br>Ahora",
      nav_uni: "La Universidad",
      nav_offer: "Oferta Académica",
      nav_research: "Investigación e Innovación",
      nav_outreach: "Vinculación",
      nav_life: "Vida Universitaria",
      nav_transparency: "Transparencia y Normativa",
      nav_contact: "Contactos",
      hero_tour: "Tour virtual<br>360º",
      main_title: '<span class="espe-green">Universidad de las Fuerzas Armadas</span> <span class="espe-black">ESPE</span>',
      search_prompt: "¿Qué quieres estudiar?",
      opt_level: "Nivel",
      opt_type: "Tipo",
      opt_modality: "Modalidad",
      opt_campus: "Campus",
      btn_search: "Buscar",
      research_title: '<span class="espe-green">Investigación</span> <span class="espe-black">e Innovación</span>',
      research_subtitle: "Generamos conocimiento que transforma la sociedad ecuatoriana y la región.",
      offer_title: '<span class="espe-black">Conoce nuestra</span> <span class="espe-green">Oferta académica</span>',
      off_grado: "Carreras de grado",
      off_posgrado: "Programas de posgrado",
      off_doctorados: "Doctorados",
      off_dual: "Formación dual",
      off_continua: "Educación continua",
      off_idiomas: "Portal de idiomas",
      alumni_title: "Historias de éxito Alumni ESPE",
      news_title: "Noticias",
      news_all: "Ver todas las noticias",
      events_title: "Eventos",
      events_subtitle: "Revisa todas las actividades que ofrece la ESPE para distintos tipos de público.",
      events_all: "Ver todos los eventos",
      certs_title: '<span class="espe-green">Certificaciones</span> <span class="espe-black">y Acreditaciones</span>',
      certs_subtitle: "La ESPE garantiza estándares internacionales de calidad en sus procesos académicos y administrativos.",
      stat_degrees: "Carreras de grado",
      stat_students: "Estudiantes activos",
      stat_years: "Años de trayectoria",
      stat_research: "Investigación Ecuador",
    },
    en: {
      skip: "Skip to main content",
      top_complaints: "SUPPORT, COMPLAINTS<br>&amp; REPORTS",
      top_admission: "ADMISSIONS",
      top_library: "LIBRARY",
      top_miespe: "MY<br>ESPE",
      top_alumni: "ALUMNI",
      top_media: "MEDIA",
      top_apply: "Apply<br>Now",
      nav_uni: "The University",
      nav_offer: "Academic Programs",
      nav_research: "Research & Innovation",
      nav_outreach: "Outreach",
      nav_life: "Campus Life",
      nav_transparency: "Transparency & Policy",
      nav_contact: "Contact",
      hero_tour: "Virtual tour<br>360º",
      main_title: '<span class="espe-green">University of the Armed Forces</span> <span class="espe-black">ESPE</span>',
      search_prompt: "What would you like to study?",
      opt_level: "Level",
      opt_type: "Type",
      opt_modality: "Modality",
      opt_campus: "Campus",
      btn_search: "Search",
      research_title: '<span class="espe-green">Research</span> <span class="espe-black">&amp; Innovation</span>',
      research_subtitle: "We generate knowledge that transforms Ecuadorian society and the region.",
      offer_title: '<span class="espe-black">Explore our</span> <span class="espe-green">Academic Programs</span>',
      off_grado: "Undergraduate",
      off_posgrado: "Graduate programs",
      off_doctorados: "Doctorates",
      off_dual: "Dual education",
      off_continua: "Continuing education",
      off_idiomas: "Language center",
      alumni_title: "ESPE Alumni Success Stories",
      news_title: "News",
      news_all: "View all news",
      events_title: "Events",
      events_subtitle: "Check all activities offered by ESPE for every audience.",
      events_all: "View all events",
      certs_title: '<span class="espe-green">Certifications</span> <span class="espe-black">&amp; Accreditations</span>',
      certs_subtitle: "ESPE guarantees international quality standards across academic and administrative processes.",
      stat_degrees: "Degree programs",
      stat_students: "Active students",
      stat_years: "Years of history",
      stat_research: "Research in Ecuador",
    },
  };

  /* -------------------- HEADER SCROLL & COMPLAINTS PILL -------------------- */
  const header = document.getElementById("masthead");
  const fabComplaintsWrap = document.getElementById("fabComplaintsWrap");

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    if (fabComplaintsWrap) {
      const showPill = y > 420;
      fabComplaintsWrap.classList.toggle("is-visible", showPill);
      fabComplaintsWrap.setAttribute("aria-hidden", String(!showPill));
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -------------------- ES / EN LANGUAGE SWITCHER -------------------- */
  const langButtons = document.querySelectorAll(".lang-flag-btn");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      const dict = I18N[lang];
      if (!dict) return;
      langButtons.forEach((b) => {
        const active = b.dataset.lang === lang;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      document.documentElement.lang = lang === "en" ? "en" : "es-ES";
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.dataset.i18nHtml;
        if (dict[key]) el.innerHTML = dict[key];
      });
    });
  });

  /* -------------------- MOBILE DRAWER -------------------- */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const closeMobileDrawer = document.getElementById("closeMobileDrawer");

  function setDrawerOpen(open) {
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    drawerBackdrop.hidden = !open;
  }
  mobileMenuBtn.addEventListener("click", () => setDrawerOpen(true));
  closeMobileDrawer.addEventListener("click", () => setDrawerOpen(false));
  drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawerOpen(false)));

  /* -------------------- CENTER-MODE HERO CAROUSEL -------------------- */
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const segs = Array.from(document.querySelectorAll(".hero-progress-seg"));
  const heroEyebrow = document.getElementById("heroEyebrow");
  const heroCampusTitle = document.getElementById("heroCampusTitle");
  const heroExploreText = document.getElementById("heroExploreText");
  const tourModalDesc = document.getElementById("tourModalDesc");
  const tourModalImg = document.getElementById("tourModalImg");
  let activeSlide = 0;
  let heroTimer = null;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function renderHeroSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    const prev = (activeSlide - 1 + slides.length) % slides.length;
    const next = (activeSlide + 1) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.remove("is-active", "is-prev", "is-next");
      if (i === activeSlide) slide.classList.add("is-active");
      else if (i === prev) slide.classList.add("is-prev");
      else if (i === next) slide.classList.add("is-next");
    });

    const meta = CAMPUS_SLIDES[activeSlide];
    heroEyebrow.textContent = meta.eyebrow;
    heroCampusTitle.textContent = meta.title;
    heroExploreText.innerHTML = meta.btnText;
    tourModalDesc.textContent = meta.tourDesc;
    tourModalImg.src = meta.img;

    segs.forEach((seg, i) => {
      seg.classList.remove("is-active");
      seg.setAttribute("aria-selected", String(i === activeSlide));
      // restart CSS progress bar transition
      void seg.offsetWidth;
      if (i === activeSlide) seg.classList.add("is-active");
    });
  }

  function startHeroAuto() {
    if (prefersReduced) return;
    stopHeroAuto();
    heroTimer = setInterval(() => renderHeroSlide(activeSlide + 1), 6000);
  }
  function stopHeroAuto() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  document.getElementById("heroPrev").addEventListener("click", () => {
    renderHeroSlide(activeSlide - 1);
    startHeroAuto();
  });
  document.getElementById("heroNext").addEventListener("click", () => {
    renderHeroSlide(activeSlide + 1);
    startHeroAuto();
  });
  segs.forEach((seg) => {
    seg.addEventListener("click", () => {
      renderHeroSlide(Number(seg.dataset.gotoSlide));
      startHeroAuto();
    });
  });
  document.querySelectorAll("[data-goto-campus]").forEach((link) => {
    link.addEventListener("click", () => {
      renderHeroSlide(Number(link.dataset.gotoCampus));
      startHeroAuto();
    });
  });

  renderHeroSlide(0);
  startHeroAuto();

  /* -------------------- ACADEMIC PROGRAM SEARCH -------------------- */
  const academicForm = document.getElementById("academicSearchForm");
  const filterNivel = document.getElementById("filterNivel");
  const filterTipo = document.getElementById("filterTipo");
  const filterModalidad = document.getElementById("filterModalidad");
  const filterCampus = document.getElementById("filterCampus");
  const searchResultsPanel = document.getElementById("searchResultsPanel");
  const searchResultsCount = document.getElementById("searchResultsCount");
  const searchResultsGrid = document.getElementById("searchResultsGrid");

  function runAcademicSearch() {
    const n = filterNivel.value;
    const t = filterTipo.value;
    const m = filterModalidad.value;
    const c = filterCampus.value;

    const matches = CAREERS.filter((item) => {
      if (n && item.nivel !== n) return false;
      if (t && item.tipo !== t) return false;
      if (m && item.modalidad !== m) return false;
      if (c && !item.campus.includes(c)) return false;
      return true;
    });

    searchResultsPanel.hidden = false;
    searchResultsCount.textContent = matches.length === 1
      ? "1 programa encontrado"
      : `${matches.length} programas encontrados`;

    if (!matches.length) {
      searchResultsGrid.innerHTML = `<div class="events-empty-state">No se encontraron programas con los filtros seleccionados.</div>`;
      return;
    }

    searchResultsGrid.innerHTML = matches.map((career, idx) => `
      <article class="career-result-card">
        <h4>${career.name}</h4>
        <div class="career-tags">
          <span class="career-tag">${career.nivel}</span>
          <span class="career-tag">${career.modalidad}</span>
          <span class="career-tag">${career.campus}</span>
        </div>
        <button type="button" class="career-detail-btn" data-career-name="${career.name}">Ver detalles →</button>
      </article>
    `).join("");

    searchResultsGrid.querySelectorAll("[data-career-name]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const career = CAREERS.find((x) => x.name === btn.dataset.careerName);
        if (!career) return;
        openDetailModal(
          career.name,
          `<p><strong>Nivel:</strong> ${career.nivel} · <strong>Tipo:</strong> ${career.tipo}</p>
           <p><strong>Modalidad:</strong> ${career.modalidad} · <strong>Duración:</strong> ${career.duration}</p>
           <p><strong>Campus:</strong> ${career.campus}</p>
           <p>${career.desc}</p>`
        );
      });
    });
  }

  academicForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runAcademicSearch();
  });
  [filterNivel, filterTipo, filterModalidad, filterCampus].forEach((sel) => {
    sel.addEventListener("change", runAcademicSearch);
  });
  document.getElementById("resetAcademicFilters").addEventListener("click", () => {
    filterNivel.value = "";
    filterTipo.value = "";
    filterModalidad.value = "";
    filterCampus.value = "";
    searchResultsPanel.hidden = true;
  });

  document.querySelectorAll("[data-preset-nivel]").forEach((a) => {
    a.addEventListener("click", () => {
      filterNivel.value = a.dataset.presetNivel;
      runAcademicSearch();
    });
  });
  document.querySelectorAll("[data-preset-modalidad]").forEach((a) => {
    a.addEventListener("click", () => {
      filterModalidad.value = a.dataset.presetModalidad;
      runAcademicSearch();
    });
  });

  /* -------------------- RESEARCH & NEWS MODALS -------------------- */
  document.querySelectorAll("[data-research-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = RESEARCH_INFO[btn.dataset.researchId];
      if (!info) return;
      openDetailModal(
        info.title,
        `<img src="${info.img}" alt="${info.title}" class="modal-preview-img" />
         <p>${info.body}</p>`
      );
    });
  });

  document.querySelectorAll(".news-card").forEach((card) => {
    const openNews = () => {
      const item = NEWS_ITEMS[Number(card.dataset.newsIndex)];
      if (!item) return;
      openDetailModal(
        item.title,
        `<span class="news-category">${item.date}</span>
         <img src="${item.img}" alt="${item.title}" class="modal-preview-img" />
         <p>${item.content}</p>`
      );
    };
    card.addEventListener("click", openNews);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openNews();
      }
    });
  });

  document.getElementById("openAllNewsBtn").addEventListener("click", (e) => {
    e.preventDefault();
    const listHtml = NEWS_ITEMS.map((n) => `
      <div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #E5E7EB;">
        <strong style="color:#00723D;">${n.title}</strong>
        <div style="font-size:12px;color:#6B7280;margin:4px 0;">${n.date}</div>
        <p style="margin:0;font-size:13.5px;">${n.content}</p>
      </div>
    `).join("");
    openDetailModal("Todas las noticias ESPE", listHtml);
  });

  /* -------------------- EVENTOS CAROUSEL & LIVE FILTERING -------------------- */
  const upcomingEventsGrid = document.getElementById("upcomingEventsGrid");
  const eventSearchInput = document.getElementById("eventSearchInput");
  const eventTypeFilter = document.getElementById("eventTypeFilter");
  const eventCampusFilter = document.getElementById("eventCampusFilter");
  let eventOffset = 0;

  function getFilteredEvents() {
    const q = eventSearchInput.value.trim().toLowerCase();
    const t = eventTypeFilter.value;
    const c = eventCampusFilter.value;
    return UPCOMING_EVENTS.filter((ev) => {
      if (t && ev.type !== t) return false;
      if (c && ev.campus !== c) return false;
      if (q && !`${ev.title} ${ev.location} ${ev.desc}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderUpcomingEvents() {
    const filtered = getFilteredEvents();
    if (!filtered.length) {
      upcomingEventsGrid.innerHTML = `<div class="events-empty-state">No hay eventos próximos con los filtros elegidos.</div>`;
      return;
    }

    if (eventOffset >= filtered.length) eventOffset = 0;
    const visible = filtered.length <= 2
      ? filtered
      : [filtered[eventOffset % filtered.length], filtered[(eventOffset + 1) % filtered.length]];

    upcomingEventsGrid.innerHTML = visible.map((ev) => `
      <article class="upcoming-event-card">
        <div class="upcoming-card-top">
          <div class="event-date-block">
            <strong>${ev.day}</strong>
            <span>${ev.month}</span>
          </div>
          <span class="event-type-badge">${ev.type}</span>
        </div>
        <h4>${ev.title}</h4>
        <ul class="event-meta-list" style="margin-bottom:8px;">
          <li>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>${ev.dateText}</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
            <span>${ev.time}</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span class="event-location-link">${ev.location}</span>
          </li>
        </ul>
        <button type="button" class="event-btn-mint" data-event-id="${ev.id}">Ver detalles &#8594;</button>
      </article>
    `).join("");

    upcomingEventsGrid.querySelectorAll("[data-event-id]").forEach((btn) => {
      btn.addEventListener("click", () => openEventDetail(btn.dataset.eventId));
    });
  }

  function openEventDetail(id) {
    const ev = id === "featured" ? FEATURED_EVENT : UPCOMING_EVENTS.find((x) => x.id === id);
    if (!ev) return;
    openDetailModal(
      ev.title,
      `<p><span class="event-type-badge">${ev.type}</span> &nbsp; <strong>${ev.campus}</strong></p>
       <p><strong>Fecha:</strong> ${ev.dateText}${ev.time ? ` · ${ev.time}` : ""}</p>
       <p><strong>Lugar:</strong> ${ev.location}</p>
       <p>${ev.desc}</p>`
    );
  }

  document.querySelector("[data-event-id='featured']").addEventListener("click", () => openEventDetail("featured"));
  document.getElementById("eventsPrev").addEventListener("click", () => {
    const len = getFilteredEvents().length;
    if (len > 2) { eventOffset = (eventOffset - 1 + len) % len; renderUpcomingEvents(); }
  });
  document.getElementById("eventsNext").addEventListener("click", () => {
    const len = getFilteredEvents().length;
    if (len > 2) { eventOffset = (eventOffset + 1) % len; renderUpcomingEvents(); }
  });
  [eventSearchInput, eventTypeFilter, eventCampusFilter].forEach((el) => {
    el.addEventListener("input", () => { eventOffset = 0; renderUpcomingEvents(); });
    el.addEventListener("change", () => { eventOffset = 0; renderUpcomingEvents(); });
  });
  renderUpcomingEvents();

  /* -------------------- 3D PERSPECTIVE GRID CANVAS + COUNTERS -------------------- */
  const canvas = document.getElementById("perspectiveGridCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let phase = 0;
    let cw = 0;
    let ch = 0;

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      cw = canvas.width = Math.max(300, Math.floor(rect.width));
      ch = canvas.height = Math.max(120, Math.floor(rect.height));
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function drawPerspectiveGrid() {
      ctx.clearRect(0, 0, cw, ch);
      const grad = ctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, "#0b0d0c");
      grad.addColorStop(0.45, "#191e1c");
      grad.addColorStop(1, "#0b0f0d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      const horizonY = ch * 0.42;

      // Subtle vertical light streaks above horizon
      for (let i = 0; i < 42; i++) {
        const x = ((i * 73 + 29) % cw);
        const alpha = 0.03 + ((i * 17) % 10) * 0.009;
        ctx.strokeStyle = `rgba(210, 235, 222, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, horizonY + 8);
        ctx.stroke();
      }

      // Soft central horizon glow
      const glow = ctx.createRadialGradient(cw / 2, horizonY, 10, cw / 2, horizonY, cw * 0.42);
      glow.addColorStop(0, "rgba(255, 255, 255, 0.22)");
      glow.addColorStop(0.4, "rgba(45, 173, 99, 0.08)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, cw, ch);

      // Perspective radiating lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      const cols = 18;
      for (let i = -cols; i <= cols; i++) {
        ctx.beginPath();
        ctx.moveTo(cw / 2 + i * 24, horizonY);
        ctx.lineTo(cw / 2 + i * 115, ch);
        ctx.stroke();
      }

      // Horizontal moving grid lines
      const rows = 8;
      for (let r = 0; r < rows; r++) {
        const t = ((r + phase) % rows) / rows;
        const y = horizonY + Math.pow(t, 1.9) * (ch - horizonY);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.04 + t * 0.14})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cw, y);
        ctx.stroke();
      }

      if (!prefersReduced) {
        phase = (phase + 0.008) % 1;
        requestAnimationFrame(drawPerspectiveGrid);
      }
    }
    drawPerspectiveGrid();
  }

  // Animated Counters
  const counters = document.querySelectorAll("[data-count-target]");
  let countersStarted = false;
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      if (countersStarted) return;
      if (entries.some((e) => e.isIntersecting)) {
        countersStarted = true;
        counters.forEach((el) => {
          const target = Number(el.dataset.countTarget);
          const prefix = el.dataset.countPrefix || "";
          const suffix = el.dataset.countSuffix || "";
          const start = performance.now();
          const dur = 1100;
          function tick(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
        io.disconnect();
      }
    }, { threshold: 0.3 });
    const impactSec = document.getElementById("impacto");
    if (impactSec) io.observe(impactSec);
  }

  /* -------------------- GENERIC MODALS -------------------- */
  const videoModal = document.getElementById("videoModal");
  const youtubeIframe = document.getElementById("youtubeIframe");
  const detailModal = document.getElementById("detailModal");
  const detailModalTitle = document.getElementById("detailModalTitle");
  const detailModalBody = document.getElementById("detailModalBody");

  function openModal(el) {
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeAllModals() {
    document.querySelectorAll(".modal-overlay").forEach((m) => { m.hidden = true; });
    youtubeIframe.src = "";
    document.body.style.overflow = "";
  }
  function openDetailModal(title, html) {
    detailModalTitle.textContent = title;
    detailModalBody.innerHTML = html;
    openModal(detailModal);
  }

  document.getElementById("openVideoModal").addEventListener("click", () => {
    youtubeIframe.src = "https://www.youtube.com/embed/mtgqapCyI-0?autoplay=1";
    openModal(videoModal);
  });

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.openModal === "tour-modal"
        ? "tourModal"
        : btn.dataset.openModal === "complaints-modal"
          ? "complaintsModal"
          : btn.dataset.openModal;
      openModal(document.getElementById(id));
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });
  document.querySelectorAll(".modal-overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov) closeAllModals();
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      setDrawerOpen(false);
    }
  });

  /* -------------------- GLOBAL SEARCH MODAL -------------------- */
  const globalSearchModal = document.getElementById("globalSearchModal");
  const globalSearchInput = document.getElementById("globalSearchInput");
  const globalSearchResults = document.getElementById("globalSearchResults");

  document.getElementById("openGlobalSearch").addEventListener("click", () => {
    openModal(globalSearchModal);
    setTimeout(() => globalSearchInput.focus(), 60);
    renderGlobalSearch("");
  });

  function renderGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    const pool = [
      ...CAREERS.slice(0, 10).map((c) => ({ label: c.name, tag: c.nivel, href: "#buscador-academico" })),
      ...NEWS_ITEMS.map((n) => ({ label: n.title, tag: "Noticia", href: "#noticias" })),
      ...UPCOMING_EVENTS.map((ev) => ({ label: ev.title, tag: ev.type, href: "#eventos" })),
    ];
    const items = q ? pool.filter((x) => x.label.toLowerCase().includes(q)) : pool.slice(0, 6);
    if (!items.length) {
      globalSearchResults.innerHTML = `<p style="margin:0;color:#6B7280;font-size:14px;">No hay resultados para "${query}".</p>`;
      return;
    }
    globalSearchResults.innerHTML = items.map((i) => `
      <a href="${i.href}" class="global-search-item" data-gs-close>
        <span>${i.label}</span>
        <span class="career-tag">${i.tag}</span>
      </a>
    `).join("");
    globalSearchResults.querySelectorAll("[data-gs-close]").forEach((a) => {
      a.addEventListener("click", closeAllModals);
    });
  }
  globalSearchInput.addEventListener("input", () => renderGlobalSearch(globalSearchInput.value));

  /* -------------------- COMPLAINTS FORM -------------------- */
  const complaintsForm = document.getElementById("complaintsForm");
  const complaintsFeedback = document.getElementById("complaintsFeedback");
  complaintsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    complaintsFeedback.hidden = false;
    complaintsFeedback.textContent = "Requerimiento registrado (demostración). Nuestro equipo se pondrá en contacto contigo.";
    complaintsForm.reset();
  });

  /* -------------------- READABLER ACCESSIBILITY -------------------- */
  const readablerBtn = document.getElementById("readablerBtn");
  const readablerPanel = document.getElementById("readablerPanel");
  let fontScale = 1;

  readablerBtn.addEventListener("click", () => {
    const open = readablerPanel.hidden;
    readablerPanel.hidden = !open;
    readablerBtn.setAttribute("aria-expanded", String(open));
  });
  document.getElementById("closeReadabler").addEventListener("click", () => {
    readablerPanel.hidden = true;
    readablerBtn.setAttribute("aria-expanded", "false");
  });
  document.getElementById("fontInc").addEventListener("click", () => {
    fontScale = Math.min(1.25, +(fontScale + 0.05).toFixed(2));
    document.documentElement.style.setProperty("--font-scale", String(fontScale));
  });
  document.getElementById("fontDec").addEventListener("click", () => {
    fontScale = Math.max(0.85, +(fontScale - 0.05).toFixed(2));
    document.documentElement.style.setProperty("--font-scale", String(fontScale));
  });
  document.querySelectorAll("[data-a11y]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cls = `a11y-${btn.dataset.a11y}`;
      const active = document.body.classList.toggle(cls);
      btn.classList.toggle("is-active", active);
    });
  });
  document.getElementById("a11yReset").addEventListener("click", () => {
    fontScale = 1;
    document.documentElement.style.setProperty("--font-scale", "1");
    document.body.classList.remove("a11y-high-contrast", "a11y-grayscale", "a11y-readable-font", "a11y-highlight-links");
    document.querySelectorAll("[data-a11y]").forEach((b) => b.classList.remove("is-active"));
  });

  /* -------------------- ASISTENTE ESPE CHATBOT -------------------- */
  const chatbotBtn = document.getElementById("chatbotBtn");
  const chatbotPanel = document.getElementById("chatbotPanel");
  const chatbotMessages = document.getElementById("chatbotMessages");
  const chatbotInput = document.getElementById("chatbotInput");

  chatbotBtn.addEventListener("click", () => {
    const open = chatbotPanel.hidden;
    chatbotPanel.hidden = !open;
    chatbotBtn.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => chatbotInput.focus(), 60);
  });
  document.getElementById("closeChatbot").addEventListener("click", () => {
    chatbotPanel.hidden = true;
    chatbotBtn.setAttribute("aria-expanded", "false");
  });

  function replyToChat(text) {
    const userMsg = document.createElement("div");
    userMsg.className = "chat-msg chat-msg--user";
    userMsg.textContent = text;
    chatbotMessages.appendChild(userMsg);

    const low = text.toLowerCase();
    let answer = "Gracias por escribirnos. Puedes usar el buscador de carreras, revisar noticias o escribir a través de Atención, quejas y denuncias.";
    if (low.includes("postul") || low.includes("admisi")) {
      answer = "Para postular a la ESPE debes seguir el proceso oficial en el botón 'Postula Ahora' y completar tu inscripción en el calendario de admisión vigente.";
    } else if (low.includes("carrera") || low.includes("oferta") || low.includes("estudi")) {
      answer = "Ofrecemos 47 carreras de grado en modalidades Presencial, En Línea y Dual, además de maestrías, doctorados y educación continua.";
    } else if (low.includes("sede") || low.includes("ubic") || low.includes("sangol") || low.includes("latac") || low.includes("domingo")) {
      answer = "La ESPE cuenta con la Matriz Sangolquí, la Sede Latacunga y la Sede Santo Domingo, además de la extensión IASA I y unidades académicas especiales.";
    }

    setTimeout(() => {
      const botMsg = document.createElement("div");
      botMsg.className = "chat-msg chat-msg--bot";
      botMsg.textContent = answer;
      chatbotMessages.appendChild(botMsg);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }, 320);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  document.getElementById("chatbotForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = chatbotInput.value.trim();
    if (!val) return;
    chatbotInput.value = "";
    replyToChat(val);
  });
  document.querySelectorAll(".chat-chip").forEach((chip) => {
    chip.addEventListener("click", () => replyToChat(chip.dataset.chatQ));
  });

  /* -------------------- COMPLIANZ COOKIE CONSENT -------------------- */
  const complianzTab = document.getElementById("complianzTab");
  const complianzDialog = document.getElementById("complianzDialog");

  function setComplianzOpen(open) {
    complianzDialog.hidden = !open;
    complianzTab.setAttribute("aria-expanded", String(open));
  }
  complianzTab.addEventListener("click", () => setComplianzOpen(complianzDialog.hidden));
  document.getElementById("footerCookieLink").addEventListener("click", () => setComplianzOpen(true));
  document.getElementById("closeComplianz").addEventListener("click", () => setComplianzOpen(false));
  ["cmplzAccept", "cmplzDeny", "cmplzPrefs"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => setComplianzOpen(false));
  });
})();
