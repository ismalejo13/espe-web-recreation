/* ==========================================================================
   ESPE Interactive Portal — Modular Vanilla JS
   ========================================================================== */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. DATA CATALOGS (Real ESPE Careers, Events, News, Accreditations, i18n)
     ------------------------------------------------------------------------ */
  const CAREERS = [
    {
      title: 'Ingeniería en Mecatrónica',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'Presencial',
      campus: ['Campus Matriz Sangolquí', 'Campus Latacunga'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a en Mecatrónica',
      desc: 'Diseño e integración de sistemas robóticos, automatización industrial, control inteligente y manufactura avanzada.'
    },
    {
      title: 'Ingeniería en Software',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'Presencial',
      campus: ['Campus Matriz Sangolquí', 'Campus Latacunga'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a en Software',
      desc: 'Arquitectura de sistemas, ingeniería web y móvil, inteligencia artificial, DevOps y calidad de software.'
    },
    {
      title: 'Ingeniería en Tecnologías de la Información',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'En Línea',
      campus: ['Campus Matriz Sangolquí', 'Campus Santo Domingo'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a en Tecnologías de la Información',
      desc: 'Infraestructura cloud, ciberseguridad, analítica de datos y gestión estratégica de servicios TIC.'
    },
    {
      title: 'Ingeniería en Biotecnología',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'Presencial',
      campus: ['Campus Matriz Sangolquí', 'Campus Santo Domingo'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a en Biotecnología',
      desc: 'Innovación genética, bioprocesos industriales, bioinformática y desarrollo sostenible aplicado a salud y agroindustria.'
    },
    {
      title: 'Ingeniería Civil',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'Presencial',
      campus: ['Campus Matriz Sangolquí'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a Civil',
      desc: 'Diseño estructural sismorresistente, obras hidráulicas, geotecnia, vialidad e infraestructura sostenible.'
    },
    {
      title: 'Ingeniería Automotriz',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'Presencial',
      campus: ['Campus Latacunga'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a Automotriz',
      desc: 'Sistemas de propulsión térmica y eléctrica, diagnóstico electrónico vehicular y diseño de autopartes.'
    },
    {
      title: 'Ingeniería Petroquímica',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'Presencial',
      campus: ['Campus Latacunga'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a Petroquímico/a',
      desc: 'Procesos de refinación, polímeros, catalizadores y transformación industrial de hidrocarburos con enfoque ambiental.'
    },
    {
      title: 'Ingeniería Agropecuaria',
      nivel: 'Grado',
      tipo: 'Ingeniería',
      modalidad: 'Presencial',
      campus: ['IASA I', 'Campus Santo Domingo'],
      duracion: '9 semestres',
      titulo: 'Ingeniero/a Agropecuario/a',
      desc: 'Producción agrícola y pecuaria tecnificada, agricultura de precisión y manejo sustentable de recursos.'
    },
    {
      title: 'Licenciatura en Administración de Empresas',
      nivel: 'Grado',
      tipo: 'Licenciatura',
      modalidad: 'Presencial',
      campus: ['Campus Matriz Sangolquí', 'Campus Latacunga'],
      duracion: '8 semestres',
      titulo: 'Licenciado/a en Administración de Empresas',
      desc: 'Dirección estratégica, finanzas corporativas, emprendimiento y gestión del talento humano.'
    },
    {
      title: 'Licenciatura en Turismo',
      nivel: 'Grado',
      tipo: 'Licenciatura',
      modalidad: 'En Línea',
      campus: ['Campus Matriz Sangolquí'],
      duracion: '8 semestres',
      titulo: 'Licenciado/a en Turismo',
      desc: 'Gestión de destinos sostenibles, patrimonio natural y cultural, hospitalidad y diseño de experiencias.'
    },
    {
      title: 'Licenciatura en Educación Básica',
      nivel: 'Grado',
      tipo: 'Licenciatura',
      modalidad: 'En Línea',
      campus: ['Campus Matriz Sangolquí'],
      duracion: '8 semestres',
      titulo: 'Licenciado/a en Educación Básica',
      desc: 'Pedagogía innovadora, didáctica digital y liderazgo educativo para la formación integral.'
    },
    {
      title: 'Licenciatura en Ciencias Militares',
      nivel: 'Grado',
      tipo: 'Licenciatura',
      modalidad: 'Presencial',
      campus: ['ESMIL'],
      duracion: '8 semestres',
      titulo: 'Licenciado/a en Ciencias Militares',
      desc: 'Formación integral en estrategia, liderazgo operativo, seguridad integral y doctrina militar.'
    },
    {
      title: 'Licenciatura en Ciencias Navales',
      nivel: 'Grado',
      tipo: 'Licenciatura',
      modalidad: 'Presencial',
      campus: ['ESMENA', 'ESSUNA'],
      duracion: '8 semestres',
      titulo: 'Licenciado/a en Ciencias Navales',
      desc: 'Navegación, operaciones marítimas, logística naval y defensa del espacio marítimo nacional.'
    },
    {
      title: 'Licenciatura en Ciencias Aeronáuticas Militares',
      nivel: 'Grado',
      tipo: 'Licenciatura',
      modalidad: 'Presencial',
      campus: ['ESMA'],
      duracion: '8 semestres',
      titulo: 'Licenciado/a en Ciencias Aeronáuticas Militares',
      desc: 'Gestión aeroespacial, meteorología aeronáutica, navegación aérea y defensa del espacio aéreo.'
    },
    {
      title: 'Medicina',
      nivel: 'Grado',
      tipo: 'Médico/a',
      modalidad: 'Presencial',
      campus: ['Campus Matriz Sangolquí'],
      duracion: '12 semestres',
      titulo: 'Médico/a Cirujano/a',
      desc: 'Formación clínica y científica de excelencia orientada a la salud integral, investigación biomédica y servicio comunitario.'
    },
    {
      title: 'Tecnología Superior en Mecatrónica Automotriz',
      nivel: 'Grado',
      tipo: 'Tecnología',
      modalidad: 'Dual',
      campus: ['Campus Latacunga'],
      duracion: '5 semestres',
      titulo: 'Tecnólogo/a Superior en Mecatrónica Automotriz',
      desc: 'Formación dual empresa-universidad en diagnóstico electrónico, mantenimiento vehicular y sistemas híbridos.'
    },
    {
      title: 'Tecnología Superior en Redes y Telecomunicaciones',
      nivel: 'Grado',
      tipo: 'Tecnología',
      modalidad: 'Dual',
      campus: ['Campus Matriz Sangolquí', 'Campus Latacunga'],
      duracion: '5 semestres',
      titulo: 'Tecnólogo/a Superior en Redes y Telecomunicaciones',
      desc: 'Despliegue de fibra óptica, redes corporativas, radioenlace y soporte de infraestructura digital.'
    },
    {
      title: 'Tecnología Superior en Logística y Transporte',
      nivel: 'Grado',
      tipo: 'Tecnología',
      modalidad: 'Dual',
      campus: ['Campus Latacunga', 'Campus Santo Domingo'],
      duracion: '5 semestres',
      titulo: 'Tecnólogo/a Superior en Logística y Transporte',
      desc: 'Cadena de suministro, gestión de flotas, inventarios inteligentes y comercio exterior en modalidad dual.'
    },
    {
      title: 'Tecnología Superior en Electrónica Aeronáutica',
      nivel: 'Grado',
      tipo: 'Tecnología',
      modalidad: 'Presencial',
      campus: ['ETFA'],
      duracion: '5 semestres',
      titulo: 'Tecnólogo/a Superior en Electrónica Aeronáutica',
      desc: 'Mantenimiento de aviónica, instrumentos de vuelo, comunicaciones aéreas y sistemas de navegación.'
    }
  ];

  const EVENTS = [
    {
      title: 'Congreso Internacional de Ciencia, Tecnología e Innovación ESPE 2026',
      type: 'Congreso',
      campus: 'Matriz Sangolquí',
      month: 'MAY',
      day: '14',
      time: '08:30 - 17:30 · Auditorio Principal',
      desc: 'Ponencias magistrales sobre IA, robótica, energías limpias y defensa estratégica.'
    },
    {
      title: 'Convocatoria de Proyectos de Investigación Semilla I+D+i',
      type: 'Convocatoria',
      campus: 'Virtual / En Línea',
      month: 'MAY',
      day: '20',
      time: 'Cierre 23:59 · Portal de Investigación',
      desc: 'Postulación abierta para grupos de investigación y semilleros estudiantiles.'
    },
    {
      title: 'Feria de Robótica, Mecatrónica y Automatización Industrial',
      type: 'Feria',
      campus: 'Sede Latacunga',
      month: 'JUN',
      day: '04',
      time: '09:00 - 16:00 · Campus Belisario Quevedo',
      desc: 'Exhibición de prototipos autónomos, vehículos eléctricos y competencias interuniversitarias.'
    },
    {
      title: 'Encuentro Nacional de Alumni ESPE y Empleabilidad',
      type: 'Encuentro',
      campus: 'Matriz Sangolquí',
      month: 'JUN',
      day: '12',
      time: '15:00 - 19:00 · Centro de Convenciones',
      desc: 'Networking con graduados líderes, empresas aliadas y mentorías profesionales.'
    },
    {
      title: 'Seminario de Biotecnología Sostenible y Agroindustria Tropical',
      type: 'Seminario',
      campus: 'Sede Santo Domingo',
      month: 'JUN',
      day: '19',
      time: '09:00 - 13:00 · Auditorio Tsáchila',
      desc: 'Casos aplicados de bioprocesos, mejoramiento genético y bioeconomía regional.'
    },
    {
      title: 'Feria de Posgrados, Doctorados y Educación Continua 2026',
      type: 'Feria',
      campus: 'Virtual / En Línea',
      month: 'JUL',
      day: '03',
      time: '10:00 - 18:00 · Plataforma ESPE Live',
      desc: 'Charlas informativas sobre maestrías, becas y procesos de admisión de cuarto nivel.'
    }
  ];

  const NEWS_ITEMS = [
    {
      title: 'ESPE fortalece sus laboratorios de robótica e inteligencia artificial en Matriz Sangolquí',
      date: '12 de abril de 2026',
      body: 'Con una inversión orientada a la investigación aplicada, la Universidad de las Fuerzas Armadas ESPE inauguró nuevas estaciones de cómputo de alto rendimiento, brazos robóticos colaborativos y celdas de manufactura inteligente para potenciar el aprendizaje práctico de sus estudiantes de grado y posgrado.'
    },
    {
      title: 'Publicado el Calendario Académico oficial para el nuevo período ordinario 2026',
      date: '8 de abril de 2026',
      body: 'El Vicerrectorado Académico General puso a disposición de la comunidad universitaria el calendario oficial con las fechas de inscripción, matrículas ordinarias y extraordinarias, inicio de clases, evaluaciones parciales y cierre de semestre en todas las sedes y modalidades.'
    },
    {
      title: 'La ESPE se consolida en el Top 5 nacional en investigación e impacto científico',
      date: '2 de abril de 2026',
      body: 'De acuerdo con los más recientes indicadores bibliométricos internacionales, la ESPE mantiene un crecimiento sostenido en artículos indexados de alto impacto, colaboración científica global y transferencia tecnológica hacia los sectores productivos y de defensa.'
    }
  ];

  const ACCREDITATIONS = [
    { name: 'ACBSP', sub: 'Business Programs Accredited' },
    { name: 'IQNET', sub: 'Certified Management System' },
    { name: 'EUR-ACE', sub: 'European Engineering Label' },
    { name: 'SCImago', sub: 'Institutions Rankings' },
    { name: 'QS', sub: 'World University Rankings' },
    { name: 'THE', sub: 'Times Higher Education' },
    { name: 'QS Stars', sub: 'Rating System Excellence' },
    { name: 'Acreditadora de Chile', sub: 'Acreditación Internacional' },
    { name: 'IAF', sub: 'International Accreditation Forum' },
    { name: 'ENAC', sub: 'Entidad Nacional de Acreditación' },
    { name: 'COMAEM', sub: 'Educación Médica Acreditada' },
    { name: 'AENOR', sub: 'Gestión de Calidad ISO 9001' }
  ];

  const I18N = {
    es: {
      skip_content: 'Saltar al contenido principal',
      util_admission: 'ADMISIÓN',
      util_library: 'BIBLIOTECA',
      util_miespe: 'MI ESPE',
      util_alumni: 'ALUMNI',
      util_media: 'MEDIOS',
      util_apply: 'Postula Ahora',
      nav_uni: 'La Universidad',
      nav_academic: 'Oferta Académica',
      nav_research: 'Investigación e Innovación',
      nav_outreach: 'Vinculación',
      nav_life: 'Vida Universitaria',
      nav_transparency: 'Transparencia y Normativa',
      nav_contacts: 'Contactos',
      hero_explore: 'Explorar sede',
      hero_tour: 'Tour virtual 360º',
      hero_tag_1: 'Campus Principal',
      hero_tag_2: 'Centro Tecnológico',
      hero_tag_3: 'Campus Sostenible',
      search_subtitle: '¿Qué quieres estudiar?',
      label_level: 'Nivel',
      label_type: 'Tipo',
      label_modality: 'Modalidad',
      label_campus: 'Campus',
      btn_search: 'Buscar',
      res_eyebrow: 'Ciencia y Tecnología',
      res_title: 'Investigación e Innovación',
      res_lead: 'Generamos conocimiento de alto impacto científico, defensa y transferencia tecnológica para el desarrollo sostenible del Ecuador.',
      offer_eyebrow: 'Formación Integral',
      offer_title: 'Conoce nuestra Oferta académica',
      video_cta: 'Ver video institucional',
      alumni_eyebrow: 'Comunidad Global',
      alumni_title: 'Historias de éxito Alumni ESPE',
      alumni_lead: 'Egresados que lideran la transformación científica, empresarial y pública dentro y fuera del Ecuador.',
      news_eyebrow: 'Actualidad Institucional',
      news_title: 'Noticias',
      news_all: 'Ver todas las noticias →',
      events_eyebrow: 'Agenda Universitaria',
      events_title: 'Eventos',
      acc_eyebrow: 'Calidad Reconocida',
      acc_title: 'Certificaciones y Acreditaciones',
      acc_lead: 'Estándares internacionales que respaldan la excelencia académica, gestión de calidad y proyección global de nuestros graduados.',
      imp_eyebrow: 'Trayectoria que Transforma',
      imp_title: 'Impacto ESPE en Cifras',
      imp_1: 'Carreras de grado',
      imp_2: 'Estudiantes activos',
      imp_3: 'Años de trayectoria',
      imp_4: 'Investigación Ecuador'
    },
    en: {
      skip_content: 'Skip to main content',
      util_admission: 'ADMISSIONS',
      util_library: 'LIBRARY',
      util_miespe: 'MY ESPE',
      util_alumni: 'ALUMNI',
      util_media: 'MEDIA',
      util_apply: 'Apply Now',
      nav_uni: 'The University',
      nav_academic: 'Academic Programs',
      nav_research: 'Research & Innovation',
      nav_outreach: 'Community Outreach',
      nav_life: 'Campus Life',
      nav_transparency: 'Transparency & Policies',
      nav_contacts: 'Contact',
      hero_explore: 'Explore campus',
      hero_tour: '360° Virtual Tour',
      hero_tag_1: 'Main Campus',
      hero_tag_2: 'Technology Hub',
      hero_tag_3: 'Sustainable Campus',
      search_subtitle: 'What do you want to study?',
      label_level: 'Level',
      label_type: 'Degree Type',
      label_modality: 'Modality',
      label_campus: 'Campus',
      btn_search: 'Search',
      res_eyebrow: 'Science & Technology',
      res_title: 'Research and Innovation',
      res_lead: 'Generating high-impact scientific knowledge, defense research, and technology transfer for sustainable development.',
      offer_eyebrow: 'Comprehensive Education',
      offer_title: 'Explore our Academic Programs',
      video_cta: 'Watch institutional video',
      alumni_eyebrow: 'Global Community',
      alumni_title: 'ESPE Alumni Success Stories',
      alumni_lead: 'Graduates leading scientific, corporate, and public transformation across Ecuador and worldwide.',
      news_eyebrow: 'Institutional Updates',
      news_title: 'News',
      news_all: 'View all news →',
      events_eyebrow: 'University Agenda',
      events_title: 'Events',
      acc_eyebrow: 'Recognized Quality',
      acc_title: 'Certifications & Accreditations',
      acc_lead: 'International standards backing academic excellence, quality management, and global employability.',
      imp_eyebrow: 'Transforming Future',
      imp_title: 'ESPE Impact in Numbers',
      imp_1: 'Undergraduate degrees',
      imp_2: 'Active students',
      imp_3: 'Years of excellence',
      imp_4: 'Research in Ecuador'
    }
  };

  /* ------------------------------------------------------------------------
     2. HEADER, DROPDOWNS, MOBILE DRAWER & LANGUAGE SWITCHER
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const navItems = Array.from(document.querySelectorAll('.primary-nav .nav-item'));
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const openDrawerBtn = document.getElementById('open-mobile-drawer');
  const closeDrawerBtn = document.getElementById('close-mobile-drawer');
  const mobileDrawerNav = document.getElementById('mobile-drawer-nav');

  function updateStickyHeader() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', updateStickyHeader, { passive: true });
  updateStickyHeader();

  // Desktop dropdown click/keyboard support
  function closeAllDropdowns() {
    navItems.forEach((item) => {
      item.classList.remove('is-open');
      const btn = item.querySelector('.nav-link');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  navItems.forEach((item) => {
    const btn = item.querySelector('.nav-link');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains('is-open');
      closeAllDropdowns();
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.primary-nav')) closeAllDropdowns();
  });

  // Build mobile drawer navigation dynamically from desktop menu
  function buildMobileDrawer() {
    if (!mobileDrawerNav) return;
    const frag = document.createDocumentFragment();
    navItems.forEach((item) => {
      const label = item.querySelector('.nav-link')?.textContent.trim() || '';
      const links = Array.from(item.querySelectorAll('.dropdown-menu a'));

      const group = document.createElement('div');
      group.className = 'mobile-acc-group';

      const accBtn = document.createElement('button');
      accBtn.type = 'button';
      accBtn.className = 'mobile-acc-btn';
      accBtn.setAttribute('aria-expanded', 'false');
      accBtn.innerHTML = `<span>${label}</span><span aria-hidden="true">+</span>`;

      const list = document.createElement('ul');
      list.className = 'mobile-acc-list';
      list.hidden = true;

      links.forEach((a) => {
        const li = document.createElement('li');
        const clone = a.cloneNode(true);
        clone.addEventListener('click', closeMobileDrawer);
        li.appendChild(clone);
        list.appendChild(li);
      });

      accBtn.addEventListener('click', () => {
        const expanded = accBtn.getAttribute('aria-expanded') === 'true';
        accBtn.setAttribute('aria-expanded', String(!expanded));
        accBtn.lastElementChild.textContent = expanded ? '+' : '−';
        list.hidden = expanded;
      });

      group.appendChild(accBtn);
      group.appendChild(list);
      frag.appendChild(group);
    });
    mobileDrawerNav.innerHTML = '';
    mobileDrawerNav.appendChild(frag);
  }

  function openMobileDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileBackdrop.hidden = false;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    openDrawerBtn?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileBackdrop.hidden = true;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    openDrawerBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  buildMobileDrawer();
  openDrawerBtn?.addEventListener('click', openMobileDrawer);
  closeDrawerBtn?.addEventListener('click', closeMobileDrawer);
  mobileBackdrop?.addEventListener('click', closeMobileDrawer);
  document.querySelectorAll('.mobile-nav-close').forEach((el) => el.addEventListener('click', closeMobileDrawer));

  // ES / EN Language Toggle
  const langButtons = document.querySelectorAll('.lang-btn');
  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.es;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      // Preserve child SVG/chevron in nav buttons
      const chevron = el.querySelector('.chevron');
      if (chevron) {
        el.childNodes[0].textContent = dict[key] + ' ';
      } else {
        el.textContent = dict[key];
      }
    });
    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     3. HERO SHOWCASE CAROUSEL
     ------------------------------------------------------------------------ */
  const heroSection = document.getElementById('hero');
  const heroSlides = Array.from(document.querySelectorAll('.hero__slide'));
  const heroDots = Array.from(document.querySelectorAll('.hero__dot'));
  const heroPrev = document.getElementById('hero-prev');
  const heroNext = document.getElementById('hero-next');
  let currentHero = 0;
  let heroTimer = null;

  function goToHeroSlide(index) {
    if (!heroSlides.length) return;
    currentHero = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentHero));
    heroDots.forEach((dot, i) => {
      const active = i === currentHero;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function startHeroAuto() {
    if (prefersReducedMotion || heroTimer) return;
    heroTimer = window.setInterval(() => goToHeroSlide(currentHero + 1), 6000);
  }

  function stopHeroAuto() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  heroPrev?.addEventListener('click', () => {
    stopHeroAuto();
    goToHeroSlide(currentHero - 1);
    startHeroAuto();
  });
  heroNext?.addEventListener('click', () => {
    stopHeroAuto();
    goToHeroSlide(currentHero + 1);
    startHeroAuto();
  });
  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      stopHeroAuto();
      goToHeroSlide(Number(dot.dataset.slide));
      startHeroAuto();
    });
  });

  heroSection?.addEventListener('mouseenter', stopHeroAuto);
  heroSection?.addEventListener('mouseleave', startHeroAuto);
  startHeroAuto();

  document.querySelectorAll('[data-jump-slide]').forEach((link) => {
    link.addEventListener('click', () => {
      goToHeroSlide(Number(link.dataset.jumpSlide));
    });
  });

  /* ------------------------------------------------------------------------
     4. ACADEMIC CAREER SEARCH & FILTERING
     ------------------------------------------------------------------------ */
  const careerForm = document.getElementById('career-search-form');
  const nivelSelect = document.getElementById('filter-nivel');
  const tipoSelect = document.getElementById('filter-tipo');
  const modSelect = document.getElementById('filter-modalidad');
  const campusSelect = document.getElementById('filter-campus');
  const careerGrid = document.getElementById('career-results-grid');
  const careerCount = document.getElementById('career-results-count');
  const resetCareerBtn = document.getElementById('reset-career-filters');

  function renderCareers(showAllHint = false) {
    if (!careerGrid || !careerCount) return;
    const nivel = nivelSelect?.value || '';
    const tipo = tipoSelect?.value || '';
    const modalidad = modSelect?.value || '';
    const campus = campusSelect?.value || '';

    const hasFilters = Boolean(tipo || modalidad || campus);
    if (resetCareerBtn) resetCareerBtn.hidden = !hasFilters;

    const matches = CAREERS.filter((c) => {
      if (nivel && c.nivel !== nivel) return false;
      if (tipo && c.tipo !== tipo) return false;
      if (modalidad && c.modalidad !== modalidad) return false;
      if (campus && !c.campus.includes(campus)) return false;
      return true;
    });

    const visibleList = hasFilters || showAllHint ? matches : matches.slice(0, 6);
    careerCount.textContent = hasFilters
      ? `Mostrando ${matches.length} carrera${matches.length === 1 ? '' : 's'} encontrada${matches.length === 1 ? '' : 's'}`
      : `Mostrando ${visibleList.length} de ${matches.length} carreras destacadas de Grado (usa los filtros para explorar todas)`;

    if (!matches.length) {
      careerGrid.innerHTML = `
        <div class="career-empty-card">
          <p><strong>No encontramos carreras que coincidan exactamente con todos los filtros seleccionados.</strong></p>
          <button type="button" class="btn btn-outline-primary btn-sm" id="inline-clear-careers">Ver todas las carreras disponibles</button>
        </div>
      `;
      document.getElementById('inline-clear-careers')?.addEventListener('click', resetCareerFilters);
      return;
    }

    careerGrid.innerHTML = visibleList
      .map(
        (c) => `
      <article class="career-card">
        <div>
          <div class="career-card__badges">
            <span class="career-badge">${c.tipo}</span>
            <span class="career-badge career-badge--mod">${c.modalidad}</span>
          </div>
          <h3>${c.title}</h3>
          <p class="career-card__campus"><strong>Sedes:</strong> ${c.campus.join(', ')}</p>
        </div>
        <button type="button" class="card-link career-detail-btn" data-career-title="${c.title}">
          Ver malla y requisitos <span aria-hidden="true">→</span>
        </button>
      </article>`
      )
      .join('');

    careerGrid.querySelectorAll('.career-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = CAREERS.find((x) => x.title === btn.dataset.careerTitle);
        if (!item) return;
        openInfoModal(
          item.title,
          `<p><strong>Título otorgado:</strong> ${item.titulo}</p>
           <p><strong>Nivel:</strong> ${item.nivel} · <strong>Tipo:</strong> ${item.tipo}</p>
           <p><strong>Modalidad:</strong> ${item.modalidad} · <strong>Duración estimada:</strong> ${item.duracion}</p>
           <p><strong>Sedes disponibles:</strong> ${item.campus.join(', ')}</p>
           <p>${item.desc}</p>
           <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
             <a href="#academic-search" class="btn btn-primary btn-sm" onclick="document.querySelector('[data-close-modal]').click()">Iniciar postulación</a>
           </div>`
        );
      });
    });
  }

  function resetCareerFilters() {
    if (tipoSelect) tipoSelect.value = '';
    if (modSelect) modSelect.value = '';
    if (campusSelect) campusSelect.value = '';
    renderCareers(true);
  }

  careerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    renderCareers(true);
  });
  [nivelSelect, tipoSelect, modSelect, campusSelect].forEach((sel) => {
    sel?.addEventListener('change', () => renderCareers(true));
  });
  resetCareerBtn?.addEventListener('click', resetCareerFilters);
  renderCareers(false);

  /* ------------------------------------------------------------------------
     5. OFERTA ACADÉMICA PILL BAR & VIDEO MODAL
     ------------------------------------------------------------------------ */
  const PILL_INFO = {
    grado: 'Más de 47 carreras de tercer nivel acreditadas en ingeniería, ciencias de la vida, administración, educación y tecnología.',
    posgrado: 'Maestrías profesionales y de investigación en áreas tecnológicas, gerenciales, educación, defensa y ciberseguridad.',
    doctorados: 'Programas doctorales PhD orientados a la generación de ciencia de frontera y redes internacionales de investigación.',
    dual: 'Formación Dual en alianza directa con empresas líderes del sector automotriz, logístico y telecomunicaciones.',
    continua: 'Diplomados, certificaciones técnicas y programas ejecutivos de actualización profesional presencial y virtual.',
    idiomas: 'Instituto de Idiomas ESPE con programas de suficiencia en Inglés, Francés y Portugués avalados internacionalmente.'
  };

  const pillLinks = document.querySelectorAll('.pill-link');
  const pillDetailText = document.getElementById('pill-detail-text');
  pillLinks.forEach((pill) => {
    pill.addEventListener('click', (e) => {
      const key = pill.dataset.pillFilter;
      pillLinks.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      if (pillDetailText && PILL_INFO[key]) {
        pillDetailText.textContent = PILL_INFO[key];
      }
      if (key === 'dual' && modSelect) {
        modSelect.value = 'Dual';
        renderCareers(true);
      } else if (key === 'grado') {
        resetCareerFilters();
      } else {
        e.preventDefault();
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. MODALS (YouTube Lightbox, Info Modal, Site Search Modal)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('modal-backdrop');
  const videoModal = document.getElementById('video-modal');
  const videoFrameWrap = document.getElementById('video-frame-wrap');
  const infoModal = document.getElementById('info-modal');
  const infoModalTitle = document.getElementById('info-modal-title');
  const infoModalBody = document.getElementById('info-modal-body');
  const searchModal = document.getElementById('search-modal');

  function closeAllModals() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    [videoModal, infoModal, searchModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    if (videoFrameWrap) videoFrameWrap.innerHTML = '';
    document.body.style.overflow = '';
  }

  function openModal(dialogEl) {
    if (!modalBackdrop || !dialogEl) return;
    [videoModal, infoModal, searchModal].forEach((m) => {
      if (m) m.hidden = m !== dialogEl;
    });
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openInfoModal(title, htmlContent) {
    if (!infoModalTitle || !infoModalBody) return;
    infoModalTitle.textContent = title;
    infoModalBody.innerHTML = htmlContent;
    openModal(infoModal);
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeAllModals();
  });

  // YouTube Lightbox
  document.getElementById('open-video-modal')?.addEventListener('click', () => {
    if (videoFrameWrap) {
      videoFrameWrap.innerHTML = `
        <iframe
          src="https://www.youtube.com/embed/mtgqapCyI-0?autoplay=1&rel=0"
          title="Video institucional Universidad de las Fuerzas Armadas ESPE"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>`;
    }
    openModal(videoModal);
  });

  // Campus Explore & 360 Virtual Tour Triggers
  const CAMPUS_DETAILS = {
    sangolqui: {
      name: 'Campus Matriz Sangolquí',
      text: 'Ubicado en la Av. General Rumiñahui s/n, Valle de los Chillos. Alberga las facultades de Ciencias de la Ingeniería, Ciencias Administrativas, Ciencias de la Vida, Medicina y laboratorios de alta tecnología.'
    },
    latacunga: {
      name: 'Sede Latacunga',
      text: 'Con campus en el centro de Latacunga y Belisario Quevedo, es el polo tecnológico de Mecatrónica, Automotriz, Petroquímica, Software y Formación Dual.'
    },
    santodomingo: {
      name: 'Sede Santo Domingo de los Tsáchilas',
      text: 'Ubicada en la Hacienda Zoila Luz (km 24 vía Quevedo). Enfocada en Biotecnología, Ingeniería Agropecuaria y Tecnologías de la Información.'
    }
  };

  document.querySelectorAll('[data-open-campus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = CAMPUS_DETAILS[btn.dataset.openCampus];
      if (!info) return;
      openInfoModal(
        info.name,
        `<p>${info.text}</p>
         <p><strong>Servicios en campus:</strong> Biblioteca central, laboratorios especializados, complejo deportivo, bienestar estudiantil y transporte universitario.</p>
         <button type="button" class="btn btn-primary btn-sm" id="modal-filter-campus">Ver carreras en esta sede</button>`
      );
      document.getElementById('modal-filter-campus')?.addEventListener('click', () => {
        closeAllModals();
        if (campusSelect) {
          const map = {
            sangolqui: 'Campus Matriz Sangolquí',
            latacunga: 'Campus Latacunga',
            santodomingo: 'Campus Santo Domingo'
          };
          campusSelect.value = map[btn.dataset.openCampus] || '';
          renderCareers(true);
          document.getElementById('academic-search')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });

  document.querySelectorAll('[data-open-tour]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const campusName = btn.dataset.openTour;
      openInfoModal(
        `Tour Virtual 360º — ${campusName}`,
        `<div style="background:linear-gradient(135deg,#043E22,#2DAD63);color:#fff;padding:28px;border-radius:12px;text-align:center;margin-bottom:16px;">
          <strong style="font-size:1.15rem;display:block;margin-bottom:8px;">Vista Panorámica Interactiva · ${campusName}</strong>
          <p style="margin:0;opacity:0.92;">Recorre aulas inteligentes, laboratorios de investigación, áreas verdes y centros deportivos de la ESPE.</p>
        </div>
        <p>Puedes agendar también una visita guiada presencial a través de la Dirección de Admisión y Bienestar Estudiantil.</p>`
      );
    });
  });

  // Research & Legal Info Triggers
  const INFO_TOPICS = {
    portal: {
      title: 'Portal de Investigación ESPE',
      html: '<p>Centraliza el acceso al repositorio institucional DSpace, perfiles de investigadores, convocatorias internas y normas éticas de publicación científica.</p><p><strong>Indicadores:</strong> Más de 3.800 publicaciones indexadas y convenios activos con universidades de América, Europa y Asia.</p>'
    },
    grupos: {
      title: 'Grupos de Investigación',
      html: '<p>La ESPE cuenta con más de 40 grupos acreditados en áreas como Robótica y Sistemas Inteligentes, Biotecnología Molecular, Materiales Avanzados, Geociencias y Seguridad y Defensa.</p>'
    },
    proyectos: {
      title: 'Proyectos de Investigación I+D+i',
      html: '<p>Los proyectos vigentes integran docencia y laboratorio para resolver desafíos reales de energía renovable, telemedicina, agricultura de precisión y ciberdefensa.</p>'
    },
    terminos: {
      title: 'Términos de Uso del Portal',
      html: '<p>El contenido informativo publicado en el portal institucional de la Universidad de las Fuerzas Armadas ESPE es de carácter público y académico. El uso indebido o alteración de sistemas institucionales está sujeto a la normativa vigente.</p>'
    },
    mapa: {
      title: 'Mapa del Sitio',
      html: '<ul style="padding-left:18px;margin:0;display:grid;gap:6px;"><li><a href="#hero">Inicio y Sedes</a></li><li><a href="#academic-search">Buscador de Carreras</a></li><li><a href="#investigacion">Investigación e Innovación</a></li><li><a href="#oferta-academica">Oferta Académica</a></li><li><a href="#alumni">Historias Alumni</a></li><li><a href="#noticias">Noticias</a></li><li><a href="#eventos">Eventos</a></li><li><a href="#acreditaciones">Acreditaciones</a></li></ul>'
    }
  };

  document.querySelectorAll('[data-info-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const topic = INFO_TOPICS[el.dataset.infoModal];
      if (topic) openInfoModal(topic.title, topic.html);
    });
  });

  // News Modals
  document.querySelectorAll('.news-read-more').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = NEWS_ITEMS[Number(btn.dataset.newsId)];
      if (!item) return;
      openInfoModal(
        item.title,
        `<p style="color:#6B21A8;font-weight:700;margin-top:0;">Noticias · ${item.date}</p><p>${item.body}</p>`
      );
    });
  });

  document.getElementById('open-all-news')?.addEventListener('click', (e) => {
    e.preventDefault();
    const listHtml = NEWS_ITEMS.map(
      (n) => `<div style="padding:12px 0;border-bottom:1px solid #DCE6E2;">
        <small style="color:#6B21A8;font-weight:700;">${n.date}</small>
        <h4 style="margin:4px 0 6px;color:#000;">${n.title}</h4>
        <p style="margin:0;">${n.body}</p>
      </div>`
    ).join('');
    openInfoModal('Todas las Noticias Institucionales', listHtml);
  });

  // Suggestions Modal
  document.getElementById('open-suggestions-modal')?.addEventListener('click', () => {
    openInfoModal(
      'Buzón de Sugerencias ESPE',
      `<form class="suggestions-form" id="suggestions-form">
        <label><strong>Sede o unidad</strong>
          <select required>
            <option value="Matriz Sangolquí">Matriz Sangolquí</option>
            <option value="Sede Latacunga">Sede Latacunga</option>
            <option value="Sede Santo Domingo">Sede Santo Domingo</option>
            <option value="Servicios Digitales">Servicios Digitales / Portal Web</option>
          </select>
        </label>
        <label><strong>Correo electrónico</strong>
          <input type="email" required placeholder="tu.correo@ejemplo.com" />
        </label>
        <label><strong>Mensaje o sugerencia</strong>
          <textarea rows="4" required placeholder="Cuéntanos cómo podemos mejorar nuestros servicios..."></textarea>
        </label>
        <button type="submit" class="btn btn-primary">Enviar sugerencia</button>
      </form>`
    );
    document.getElementById('suggestions-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      infoModalBody.innerHTML = `<div style="text-align:center;padding:24px 12px;">
        <strong style="color:#00723D;font-size:1.15rem;display:block;margin-bottom:8px;">¡Gracias por tu aporte!</strong>
        <p style="margin:0;">Tu sugerencia ha sido registrada en el sistema de atención ciudadana de la ESPE.</p>
      </div>`;
    });
  });

  // Global Site Search Modal
  const openSiteSearchBtn = document.getElementById('open-site-search');
  const globalSearchForm = document.getElementById('global-search-form');
  const globalSearchInput = document.getElementById('global-search-input');
  const globalSearchResults = document.getElementById('global-search-results');

  openSiteSearchBtn?.addEventListener('click', () => {
    openModal(searchModal);
    window.setTimeout(() => globalSearchInput?.focus(), 60);
  });

  function runGlobalSearch(q) {
    if (!globalSearchResults) return;
    const term = q.trim().toLowerCase();
    if (!term) {
      globalSearchResults.innerHTML = '<p class="muted-hint">Escribe una palabra clave para buscar carreras, noticias o eventos.</p>';
      return;
    }

    const hits = [];
    CAREERS.forEach((c) => {
      if (c.title.toLowerCase().includes(term) || c.campus.join(' ').toLowerCase().includes(term)) {
        hits.push({ tag: 'Carrera', title: c.title, sub: `${c.modalidad} · ${c.campus.join(', ')}`, href: '#academic-search' });
      }
    });
    NEWS_ITEMS.forEach((n) => {
      if (n.title.toLowerCase().includes(term) || n.body.toLowerCase().includes(term)) {
        hits.push({ tag: 'Noticia', title: n.title, sub: n.date, href: '#noticias' });
      }
    });
    EVENTS.forEach((ev) => {
      if (ev.title.toLowerCase().includes(term) || ev.campus.toLowerCase().includes(term)) {
        hits.push({ tag: `Evento · ${ev.type}`, title: ev.title, sub: `${ev.day} ${ev.month} · ${ev.campus}`, href: '#eventos' });
      }
    });

    if (!hits.length) {
      globalSearchResults.innerHTML = '<p class="muted-hint">No se encontraron coincidencias para tu búsqueda.</p>';
      return;
    }

    globalSearchResults.innerHTML = hits
      .slice(0, 8)
      .map(
        (h) => `<a href="${h.href}" class="search-hit" data-search-jump>
          <small>${h.tag}</small>
          <strong>${h.title}</strong>
          <span>${h.sub}</span>
        </a>`
      )
      .join('');

    globalSearchResults.querySelectorAll('[data-search-jump]').forEach((a) => {
      a.addEventListener('click', closeAllModals);
    });
  }

  globalSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runGlobalSearch(globalSearchInput?.value || '');
  });
  globalSearchInput?.addEventListener('input', () => runGlobalSearch(globalSearchInput.value));

  /* ------------------------------------------------------------------------
     7. ALUMNI SUCCESS CAROUSEL
     ------------------------------------------------------------------------ */
  const alumniCards = Array.from(document.querySelectorAll('.alumni-card'));
  const alumniDots = Array.from(document.querySelectorAll('.alumni-dot'));
  let alumniIndex = 0;

  function setAlumniSlide(idx) {
    if (!alumniCards.length) return;
    alumniIndex = (idx + alumniCards.length) % alumniCards.length;
    alumniCards.forEach((c, i) => c.classList.toggle('is-active', i === alumniIndex));
    alumniDots.forEach((d, i) => d.classList.toggle('is-active', i === alumniIndex));
  }

  document.getElementById('alumni-prev')?.addEventListener('click', () => setAlumniSlide(alumniIndex - 1));
  document.getElementById('alumni-next')?.addEventListener('click', () => setAlumniSlide(alumniIndex + 1));
  alumniDots.forEach((dot) => {
    dot.addEventListener('click', () => setAlumniSlide(Number(dot.dataset.alumniDot)));
  });

  /* ------------------------------------------------------------------------
     8. EVENTS LIVE FILTERING
     ------------------------------------------------------------------------ */
  const eventSearchInput = document.getElementById('event-search-input');
  const eventTypeSelect = document.getElementById('event-type-select');
  const eventCampusSelect = document.getElementById('event-campus-select');
  const eventsGrid = document.getElementById('events-grid');
  const eventsEmpty = document.getElementById('events-empty');
  const resetEventsBtn = document.getElementById('reset-event-filters');

  function renderEvents() {
    if (!eventsGrid || !eventsEmpty) return;
    const query = (eventSearchInput?.value || '').trim().toLowerCase();
    const type = eventTypeSelect?.value || '';
    const campus = eventCampusSelect?.value || '';

    const filtered = EVENTS.filter((ev) => {
      const matchQuery = !query || ev.title.toLowerCase().includes(query) || ev.desc.toLowerCase().includes(query);
      const matchType = !type || ev.type === type;
      const matchCampus = !campus || ev.campus === campus;
      return matchQuery && matchType && matchCampus;
    });

    if (!filtered.length) {
      eventsGrid.innerHTML = '';
      eventsGrid.hidden = true;
      eventsEmpty.hidden = false;
      return;
    }

    eventsEmpty.hidden = true;
    eventsGrid.hidden = false;
    eventsGrid.innerHTML = filtered
      .map(
        (ev) => `
      <article class="event-card">
        <div class="event-date-box">
          <span class="event-date-box__month">${ev.month}</span>
          <span class="event-date-box__day">${ev.day}</span>
        </div>
        <div class="event-card__content">
          <span class="event-type-tag">${ev.type}</span>
          <h3>${ev.title}</h3>
          <p class="event-meta"><strong>${ev.campus}</strong><br/>${ev.time}</p>
        </div>
      </article>`
      )
      .join('');
  }

  [eventSearchInput, eventTypeSelect, eventCampusSelect].forEach((el) => {
    el?.addEventListener('input', renderEvents);
    el?.addEventListener('change', renderEvents);
  });
  document.getElementById('events-filter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    renderEvents();
  });
  resetEventsBtn?.addEventListener('click', () => {
    if (eventSearchInput) eventSearchInput.value = '';
    if (eventTypeSelect) eventTypeSelect.value = '';
    if (eventCampusSelect) eventCampusSelect.value = '';
    renderEvents();
  });
  renderEvents();

  /* ------------------------------------------------------------------------
     9. ACCREDITATIONS INFINITE MARQUEE
     ------------------------------------------------------------------------ */
  const marqueeTrack = document.getElementById('accreditation-marquee');
  if (marqueeTrack) {
    const markup = ACCREDITATIONS.map(
      (a) => `
      <div class="accred-badge" role="group" aria-label="${a.name}: ${a.sub}">
        <span class="accred-badge__mark">
          <span class="accred-badge__dot" aria-hidden="true"></span>
          ${a.name}
        </span>
        <span class="accred-badge__sub">${a.sub}</span>
      </div>`
    ).join('');
    // Duplicate sequence so CSS -50% translate creates a seamless loop
    marqueeTrack.innerHTML = markup + markup;
  }

  /* ------------------------------------------------------------------------
     10. IMPACT 3D PERSPECTIVE GRID CANVAS + INTERSECTION COUNTERS
     ------------------------------------------------------------------------ */
  const impactBand = document.getElementById('impact-band');
  const canvas = document.getElementById('impact-grid-canvas');
  const statNumbers = Array.from(document.querySelectorAll('.impact-number'));

  function initPerspectiveGrid() {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let offset = 0;
    let rafId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const horizonY = height * 0.24;
      const vanishX = width * 0.5;

      // Subtle glowing horizon
      const grad = ctx.createLinearGradient(0, horizonY, 0, height);
      grad.addColorStop(0, 'rgba(45, 173, 99, 0.35)');
      grad.addColorStop(1, 'rgba(0, 114, 61, 0.05)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;

      // Perspective radiating lines
      const cols = 18;
      for (let i = -cols; i <= cols; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 26, horizonY);
        ctx.lineTo(vanishX + i * 165, height);
        ctx.stroke();
      }

      // Moving horizontal depth lines
      const rows = 14;
      for (let r = 0; r < rows; r++) {
        const progress = ((r + offset) % rows) / rows;
        const y = horizonY + Math.pow(progress, 2.2) * (height - horizonY);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(45, 173, 99, ${0.12 + progress * 0.32})`;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        offset = (offset + 0.02) % rows;
        rafId = window.requestAnimationFrame(draw);
      }
    }

    resize();
    draw();
    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion) draw();
    });
  }

  function animateCounters() {
    statNumbers.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      if (prefersReducedMotion) {
        el.textContent = `${prefix}${target}${suffix}`;
        return;
      }
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased);
        el.textContent = `${prefix}${val}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  initPerspectiveGrid();

  if (impactBand && 'IntersectionObserver' in window) {
    let counted = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !counted) {
          counted = true;
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(impactBand);
  } else {
    animateCounters();
  }

  /* ------------------------------------------------------------------------
     11. FLOATING OVERLAYS: READABLER, ASISTENTE ESPE, COMPLIANZ
     ------------------------------------------------------------------------ */
  // A. Readabler Accessibility Toolbar
  const readablerTrigger = document.getElementById('readabler-trigger');
  const readablerPanel = document.getElementById('readabler-panel');
  const closeReadabler = document.getElementById('close-readabler');
  const fontLabel = document.getElementById('a11y-font-label');
  let fontScale = 1;

  function setReadablerOpen(open) {
    if (!readablerPanel || !readablerTrigger) return;
    readablerPanel.hidden = !open;
    readablerTrigger.setAttribute('aria-expanded', String(open));
  }

  readablerTrigger?.addEventListener('click', () => setReadablerOpen(readablerPanel.hidden));
  closeReadabler?.addEventListener('click', () => setReadablerOpen(false));

  function updateFontScale(delta) {
    fontScale = Math.min(1.3, Math.max(0.85, Number((fontScale + delta).toFixed(2))));
    document.documentElement.style.setProperty('--a11y-scale', String(fontScale));
    if (fontLabel) fontLabel.textContent = `${Math.round(fontScale * 100)}%`;
  }

  document.getElementById('a11y-font-inc')?.addEventListener('click', () => updateFontScale(0.1));
  document.getElementById('a11y-font-dec')?.addEventListener('click', () => updateFontScale(-0.1));

  const A11Y_TOGGLES = [
    { id: 'a11y-contrast', cls: 'a11y-high-contrast' },
    { id: 'a11y-grayscale', cls: 'a11y-grayscale' },
    { id: 'a11y-readable-font', cls: 'a11y-readable-font' },
    { id: 'a11y-highlight-links', cls: 'a11y-highlight-links' }
  ];

  A11Y_TOGGLES.forEach(({ id, cls }) => {
    const btn = document.getElementById(id);
    btn?.addEventListener('click', () => {
      const next = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(next));
      const stateBadge = btn.querySelector('.a11y-pill-state');
      if (stateBadge) stateBadge.textContent = next ? 'ON' : 'OFF';
      document.body.classList.toggle(cls, next);
    });
  });

  document.getElementById('a11y-reset')?.addEventListener('click', () => {
    fontScale = 1;
    updateFontScale(0);
    A11Y_TOGGLES.forEach(({ id, cls }) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.setAttribute('aria-pressed', 'false');
        const stateBadge = btn.querySelector('.a11y-pill-state');
        if (stateBadge) stateBadge.textContent = 'OFF';
      }
      document.body.classList.remove(cls);
    });
  });

  // B. Asistente ESPE Chatbot
  const chatbotLauncher = document.getElementById('chatbot-launcher');
  const chatbotWindow = document.getElementById('chatbot-window');
  const closeChatbot = document.getElementById('close-chatbot');
  const chatbotForm = document.getElementById('chatbot-form');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotMessages = document.getElementById('chatbot-messages');

  function toggleChatbot(open) {
    if (!chatbotWindow || !chatbotLauncher) return;
    chatbotWindow.hidden = !open;
    chatbotLauncher.setAttribute('aria-expanded', String(open));
    if (open) chatbotInput?.focus();
  }

  chatbotLauncher?.addEventListener('click', () => toggleChatbot(chatbotWindow.hidden));
  closeChatbot?.addEventListener('click', () => toggleChatbot(false));

  function getBotReply(query) {
    const q = query.toLowerCase();
    if (q.includes('postul') || q.includes('admisi')) {
      return 'Para postular a la ESPE debes completar el registro nacional, rendir la evaluación de capacidades y seleccionar tu carrera y sede en el portal de Admisión ESPE. Usa el buscador superior para revisar nuestra oferta.';
    }
    if (q.includes('carrera') || q.includes('sangolqu') || q.includes('estudi')) {
      return 'Ofrecemos 47 carreras de grado entre Ingenierías, Licenciaturas, Medicina y Tecnologías en modalidades Presencial, Dual y En Línea. Puedes filtrarlas en la sección "¿Qué quieres estudiar?".';
    }
    if (q.includes('sede') || q.includes('ubica') || q.includes('latacunga') || q.includes('domingo')) {
      return 'Nuestras sedes principales son Matriz Sangolquí (Valle de los Chillos), Sede Latacunga y Sede Santo Domingo, además de IASA I y centros académicos militares y navales.';
    }
    if (q.includes('beca') || q.includes('ayuda')) {
      return 'La ESPE otorga becas por excelencia académica, situación socioeconómica, mérito deportivo, discapacidad e investigación a través de Bienestar Estudiantil.';
    }
    if (q.includes('idioma') || q.includes('ingles')) {
      return 'El Instituto de Idiomas ESPE ofrece suficiencia en Inglés, Francés y Portugués para estudiantes y público en general.';
    }
    return '¡Gracias por consultar con el Asistente ESPE! Te recomiendo explorar nuestro buscador de carreras, consultar la sección de Noticias/Eventos o escribir a admision@espe.edu.ec para atención personalizada.';
  }

  function appendChatMessage(text, who) {
    if (!chatbotMessages) return;
    const msg = document.createElement('div');
    msg.className = `chat-msg chat-msg--${who}`;
    const p = document.createElement('p');
    p.textContent = text;
    msg.appendChild(p);
    chatbotMessages.appendChild(msg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function handleUserChat(text) {
    const clean = text.trim();
    if (!clean) return;
    appendChatMessage(clean, 'user');
    window.setTimeout(() => {
      appendChatMessage(getBotReply(clean), 'bot');
    }, 350);
  }

  chatbotForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!chatbotInput) return;
    handleUserChat(chatbotInput.value);
    chatbotInput.value = '';
  });

  document.querySelectorAll('.chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => handleUserChat(chip.dataset.chatQ || chip.textContent));
  });

  // C. Complianz Cookie Consent
  const complianzTab = document.getElementById('complianz-tab');
  const complianzBanner = document.getElementById('complianz-banner');
  const complianzClose = document.getElementById('complianz-close');
  const complianzOptions = document.getElementById('complianz-options');
  const prefsToggle = document.getElementById('cmplz-prefs-toggle');

  function openComplianz(show) {
    if (!complianzBanner || !complianzTab) return;
    complianzBanner.hidden = !show;
    complianzTab.setAttribute('aria-expanded', String(show));
  }

  complianzTab?.addEventListener('click', () => openComplianz(complianzBanner.hidden));
  complianzClose?.addEventListener('click', () => openComplianz(false));
  document.getElementById('open-privacy-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    openComplianz(true);
  });

  prefsToggle?.addEventListener('click', () => {
    if (!complianzOptions) return;
    complianzOptions.hidden = !complianzOptions.hidden;
    prefsToggle.textContent = complianzOptions.hidden ? 'Ver preferencias' : 'Guardar preferencias';
  });

  function saveConsent(label) {
    try {
      window.localStorage.setItem('espe_cmplz_consent', label);
    } catch (_) {
      /* ignore storage errors in restricted contexts */
    }
    openComplianz(false);
    if (complianzTab) complianzTab.textContent = `Consentimiento: ${label}`;
  }

  document.getElementById('cmplz-accept')?.addEventListener('click', () => saveConsent('Aceptado'));
  document.getElementById('cmplz-deny')?.addEventListener('click', () => saveConsent('Solo necesarias'));

  try {
    const saved = window.localStorage.getItem('espe_cmplz_consent');
    if (saved && complianzTab) {
      complianzTab.textContent = `Consentimiento: ${saved}`;
    }
  } catch (_) {
    /* ignore */
  }

  // Global Escape Key Handler
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeAllDropdowns();
    closeMobileDrawer();
    closeAllModals();
    setReadablerOpen(false);
    toggleChatbot(false);
    openComplianz(false);
  });
})();
