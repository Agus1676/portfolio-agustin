// ==========================================================================
// AGUSTÍN POLLÁN — LENIS, WEBGL SHADER, 3D STACK & ES/EN BILINGUAL ENGINE
// ==========================================================================
import Lenis from 'lenis';

const I18N = {
    es: {
        'meta.title': 'Agustín Pollán — Full Stack Developer | Web, E-Commerce & Automatización IA',
        'cursor.visit': 'Visitar sitio',
        'nav.work': 'Proyectos',
        'nav.clients': 'Clientes en vivo',
        'nav.services': 'Servicios',
        'nav.process': 'Proceso',
        'nav.cta': 'Consultar proyecto',
        'hero.headline': 'Desarrollo web a medida, e-commerce y automatización con IA.',
        'hero.subcopy': 'Construimos tiendas con stock en tiempo real, sistemas de reserva directa sin comisiones y asistentes inteligentes con IA para negocios que operan todos los días.',
        'hero.ctaPrimary': 'Solicitar presupuesto',
        'hero.ctaSecondary': 'Explorar trabajos',
        'hero.tagRealEstate': 'Inmobiliaria',
        'hero.tagMedia': 'Audiovisual',
        'hero.tagHospitality': 'Hotelería',
        'hero.stageHint': 'Tocá una ventana para traerla al frente.',
        'work.heading': 'Plataformas destacadas',
        'work.summary': 'Selección de sistemas comerciales en producción diseñados y programados de punta a punta, desde la interfaz hasta la base de datos y el panel de administración.',
        'work.openLive': 'Abrir plataforma en vivo',
        'case1.cat': 'Real Estate & Alquileres',
        'case1.desc': 'Portal inmobiliario full-stack para alquileres de temporada y ventas en Necochea y Quequén. Integra buscador multi-criterio por fechas de estadía, capacidad, zona y tipología con un panel privado para administrar propiedades e imágenes.',
        'case1.tag4': 'Panel Propietario',
        'case2.cat': 'Hotelería Boutique',
        'case2.desc': 'Experiencia digital editorial y motor de consulta de disponibilidad directa para hotel boutique a metros del mar. Pensado para convertir tráfico directo sin pagar comisiones a portales intermediarios.',
        'case2.tag4': 'Reservas Directas',
        'case3.cat': 'Producción Audiovisual',
        'case3.desc': 'Plataforma bilingüe (español e inglés) para estudio de locución comercial y doblaje internacional. Incluye reproductor propio de demos en alta fidelidad alojados en la nube, catálogo audiovisual y agenda de sesiones.',
        'case3.tag4': 'Multi-idioma ES/EN',
        'case4.cat': 'E-Commerce Especializado',
        'case4.desc': 'Tienda online de coleccionismo e importación directa en Recoleta, CABA. Resuelve cotización referenciada en dólar en vivo, control estricto de stock unitario para piezas únicas, preventas y despachos a todo el país.',
        'case4.tag4': 'Precios USD/ARS',
        'case5.cat': 'Hotelería & Turismo',
        'case5.desc': 'Sitio institucional de estética editorial con cotizador online de estadías para hotel costero en Necochea. Combina catálogo detallado de habitaciones familiares, servicios incluidos y consulta inmediata de disponibilidad.',
        'case5.tag3': 'Cotizador de Estadías',
        'case5.tag4': 'SEO Local',
        'archive.heading': 'Más marcas operando en producción',
        'archive.filterAll': 'Todos (7)',
        'archive.filterEco': 'E-Commerce (5)',
        'archive.filterHot': 'Hotelería (2)',
        'archive.row1.vert': 'E-Commerce & Gestión de Inventario',
        'archive.row1.summary': 'Tienda oficial en Recoleta (CABA) con buscador instantáneo, reglas de descuento por medio de pago y stock en base de datos.',
        'archive.row2.vert': 'Hotelería & Reserva Directa',
        'archive.row2.summary': 'Plataforma hotelera en Villa Díaz Vélez con consulta directa por categoría de habitación y administración sobre Supabase.',
        'archive.row3.vert': 'Hotelería Frente al Mar',
        'archive.row3.summary': 'Sitio web oficial y canal de reservas directas para hotel con suites, hidromasaje y microcine a 30 metros de la playa.',
        'archive.row4.vert': 'E-Commerce Indumentaria & Streetwear',
        'archive.row4.summary': 'Tienda online de indumentaria urbana y deportiva con selector de talles, colecciones de temporada y envíos nacionales.',
        'archive.row5.vert': 'E-Commerce & Panel Cloud',
        'archive.row5.summary': 'E-commerce regional para La Plata, Berisso y Ensenada con carrito persistente, promociones bancarias y sincronización Firebase.',
        'archive.row6.vert': 'E-Commerce & Stock Real',
        'archive.row6.summary': 'Catálogo e-commerce sincronizado en tiempo real con Supabase, filtrado por objetivos físicos y guía nutricional.',
        'archive.row7.vert': 'E-Commerce Automotriz',
        'archive.row7.summary': 'Tienda oficial mayorista y minorista de estética vehicular, detailing e iluminación automotriz con envíos a todo el país.',
        'services.heading': 'Soluciones diseñadas para operar y escalar',
        'services.summary': 'Cada negocio tiene reglas propias. Desarrollamos activos digitales sin plantillas genéricas ni comisiones mensuales sobre tus ventas.',
        'services.s1.title': 'E-Commerce y catálogos con stock real',
        'services.s1.desc': 'Tiendas veloces pensadas para recibir tráfico de campañas sin caídas ni demoras. Gestión de inventario en tiempo real, variantes, precios bimonetarios, descuentos por medio de pago y panel privado simple para tu equipo.',
        'services.s2.title': 'Sistemas de reserva para hoteles e inmobiliarias',
        'services.s2.desc': 'Canales propios de consulta y reserva directa para captar clientes sin entregar margen a plataformas intermediarias. Cotizadores de estadía por fechas, filtros avanzados de propiedades y posicionamiento local en Google.',
        'services.s3.title': 'Aplicaciones web y software a medida',
        'services.s3.desc': 'Portales autogestionables, reproductores multimedia en la nube, paneles administrativos con control de acceso y bases de datos PostgreSQL diseñadas específicamente alrededor de tu flujo de trabajo.',
        'services.s4.title': 'Automatización con IA, agentes y chatbots',
        'services.s4.desc': 'Asistentes conversacionales con inteligencia artificial integrados a tu web, agenda y base de datos. Flujos automatizados a medida para atender consultas las 24 horas, calificar clientes potenciales, consultar disponibilidad o stock y eliminar tareas manuales repetitivas.',
        'process.heading': 'Proceso de trabajo',
        'process.summary': 'Trato directo de principio a fin con quien diseña, programa y pone en marcha tu sistema.',
        'process.p1.title': 'Relevamiento y arquitectura',
        'process.p1.desc': 'Analizamos tu operación comercial, definimos la estructura de datos y acordamos un alcance cerrado con plazos claros.',
        'process.p2.title': 'Diseño visual y desarrollo',
        'process.p2.desc': 'Construimos la interfaz a medida para móviles y escritorio junto con la base de datos, automatizaciones y tu panel privado.',
        'process.p3.title': 'Dominio, despliegue y puesta en vivo',
        'process.p3.desc': 'Publicamos sobre infraestructura global con certificado SSL, configuración de dominio propio, indexación SEO y capacitación de uso.',
        'contact.heading': 'Contame sobre tu proyecto',
        'contact.summary': 'Completá el formulario con los detalles de tu negocio o escribime por correo. Respondo dentro de las 24 horas con un diagnóstico técnico y presupuesto estimado.',
        'contact.emailLabel': 'Correo electrónico',
        'contact.phoneLabel': 'Teléfono',
        'form.nameLabel': 'Nombre y empresa',
        'form.namePlaceholder': 'Martín Gómez · Empresa',
        'form.emailLabel': 'Correo electrónico',
        'form.emailPlaceholder': 'nombre@empresa.com',
        'form.typeLabel': 'Tipo de desarrollo',
        'form.optEcommerce': 'E-Commerce / Tienda Online con stock',
        'form.optHospitality': 'Plataforma para Hotelería o Inmobiliaria',
        'form.optAutomation': 'Automatización con IA / Chatbot Inteligente',
        'form.optCorporate': 'Sitio Web Institucional a Medida',
        'form.optCustom': 'Sistema o Aplicación Web Personalizada',
        'form.detailsLabel': 'Detalles y objetivos del proyecto',
        'form.detailsPlaceholder': 'Rubro de tu negocio, si ya contás con un sitio actual y qué funcionalidades o automatizaciones necesitás...',
        'form.submit': 'Enviar consulta',
        'form.sending': 'Enviando consulta...',
        'form.errEmpty': 'Completá tu nombre, correo electrónico y una breve descripción del proyecto.',
        'form.okMsg': 'Consulta enviada correctamente. Te responderé por correo dentro de las próximas 24 horas.',
        'form.errNet': 'No se pudo procesar el envío en este momento. Podés escribirme directamente a agustinpollanceo@gmail.com.',
        'footer.role': 'Full Stack Developer · Argentina',
        'footer.home': 'Inicio',
        'footer.work': 'Proyectos',
        'footer.email': 'Correo'
    },
    en: {
        'meta.title': 'Agustín Pollán — Full Stack Developer | Web, E-Commerce & AI Automation',
        'cursor.visit': 'Visit live site',
        'nav.work': 'Projects',
        'nav.clients': 'Live Clients',
        'nav.services': 'Services',
        'nav.process': 'Process',
        'nav.cta': 'Start a project',
        'hero.headline': 'Custom web engineering, e-commerce, and AI automation.',
        'hero.subcopy': 'Building real-time inventory stores, zero-commission direct booking engines, and custom AI agents for businesses operating every day.',
        'hero.ctaPrimary': 'Request a quote',
        'hero.ctaSecondary': 'Explore projects',
        'hero.tagRealEstate': 'Real Estate',
        'hero.tagMedia': 'Voice & Media',
        'hero.tagHospitality': 'Hospitality',
        'hero.stageHint': 'Click any window to bring it forward.',
        'work.heading': 'Featured platforms',
        'work.summary': 'End-to-end commercial systems running in production, engineered from custom frontend interfaces down to cloud databases and private admin panels.',
        'work.openLive': 'Open live platform',
        'case1.cat': 'Real Estate & Rentals',
        'case1.desc': 'Full-stack real estate portal for seasonal rentals and property sales in Necochea and Quequén. Features multi-criteria search by check-in dates, guest capacity, zone, and property type, backed by a private cloud management dashboard.',
        'case1.tag4': 'Admin Dashboard',
        'case2.cat': 'Boutique Hospitality',
        'case2.desc': 'Editorial digital experience and direct availability engine for a coastal boutique hotel, engineered to convert direct bookings without paying OTA commissions.',
        'case2.tag4': 'Direct Bookings',
        'case3.cat': 'Audio & Media Production',
        'case3.desc': 'Bilingual (Spanish & English) platform for a commercial voiceover and international dubbing studio, featuring a custom cloud-streamed high-fidelity demo player, video showcase, and session booking.',
        'case3.tag4': 'Bilingual ES/EN',
        'case4.cat': 'Specialized E-Commerce',
        'case4.desc': 'Collectibles and direct-import online store in Buenos Aires. Handles live USD-indexed pricing converted to local currency, strict single-unit inventory control for graded items, pre-orders, and nationwide shipping.',
        'case4.tag4': 'Live USD/ARS Pricing',
        'case5.cat': 'Hospitality & Tourism',
        'case5.desc': 'Editorial website and interactive online stay estimator for a seaside hotel, combining detailed family room catalogs, included amenities, and instant availability inquiries.',
        'case5.tag3': 'Stay Estimator',
        'case5.tag4': 'Local SEO',
        'archive.heading': 'More brands running in production',
        'archive.filterAll': 'All (7)',
        'archive.filterEco': 'E-Commerce (5)',
        'archive.filterHot': 'Hospitality (2)',
        'archive.row1.vert': 'E-Commerce & Inventory Management',
        'archive.row1.summary': 'Official sports nutrition store in Recoleta (Buenos Aires) with instant search, payment-method discount rules, and live database stock.',
        'archive.row2.vert': 'Hospitality & Direct Booking',
        'archive.row2.summary': 'Contemporary coastal hotel platform featuring direct availability inquiries by room category and Supabase backend management.',
        'archive.row3.vert': 'Beachfront Hospitality',
        'archive.row3.summary': 'Official website and direct booking channel for a beachfront hotel featuring spa suites and an exclusive private micro-cinema.',
        'archive.row4.vert': 'Apparel & Streetwear E-Commerce',
        'archive.row4.summary': 'Sportswear and streetwear online store with size variant selectors, seasonal collections, and nationwide parcel shipping.',
        'archive.row5.vert': 'E-Commerce & Cloud Admin',
        'archive.row5.summary': 'Regional sports supplement store with persistent cart, bank promotion rules, and real-time Firebase cloud synchronization.',
        'archive.row6.vert': 'E-Commerce & Live Stock',
        'archive.row6.summary': 'Online store synced in real time with Supabase, featuring goal-based product filtering and an integrated nutrition guide.',
        'archive.row7.vert': 'Automotive E-Commerce',
        'archive.row7.summary': 'Retail and wholesale car detailing and automotive LED lighting store with nationwide shipping across Argentina.',
        'services.heading': 'Solutions built to operate and scale',
        'services.summary': 'Every business runs on its own rules. We build proprietary digital assets with zero generic templates and zero monthly sales commissions.',
        'services.s1.title': 'E-Commerce & real-time inventory catalogs',
        'services.s1.desc': 'High-speed online stores built to handle paid ad traffic seamlessly. Real-time stock control, product variants, dual-currency pricing, payment discounts, and a straightforward private admin panel for your team.',
        'services.s2.title': 'Direct booking engines for hotels & real estate',
        'services.s2.desc': 'Dedicated inquiry and direct booking channels that capture guests and tenants without giving away margin to third-party marketplaces. Date-based stay estimators, property filters, and local Google SEO.',
        'services.s3.title': 'Custom web applications & business software',
        'services.s3.desc': 'Self-managed portals, cloud media players, role-based admin dashboards, and PostgreSQL databases tailored around your exact operational workflow.',
        'services.s4.title': 'AI automation, agents & smart chatbots',
        'services.s4.desc': 'Conversational AI assistants wired directly into your website, calendar, and database. Custom automated workflows that answer customer inquiries 24/7, qualify leads, check live stock or availability, and eliminate repetitive manual work.',
        'process.heading': 'How we work',
        'process.summary': 'Direct communication from day one with the developer designing, engineering, and shipping your platform.',
        'process.p1.title': 'Discovery & architecture',
        'process.p1.desc': 'We map out your commercial workflow, define the data model, and lock in a clear technical scope and timeline.',
        'process.p2.title': 'Interface design & engineering',
        'process.p2.desc': 'We build a custom responsive interface alongside your cloud database, AI automations, and private management dashboard.',
        'process.p3.title': 'Domain, deployment & launch',
        'process.p3.desc': 'We deploy on global edge infrastructure with SSL, custom domain setup, search indexing, and hands-on team onboarding.',
        'contact.heading': 'Tell me about your project',
        'contact.summary': 'Fill out the form with your project goals or reach out via email. I reply within 24 hours with a technical roadmap and estimated quote.',
        'contact.emailLabel': 'Email',
        'contact.phoneLabel': 'Phone',
        'form.nameLabel': 'Name & company',
        'form.namePlaceholder': 'Alex Morgan · Company',
        'form.emailLabel': 'Email address',
        'form.emailPlaceholder': 'name@company.com',
        'form.typeLabel': 'Development type',
        'form.optEcommerce': 'E-Commerce / Online Store with live stock',
        'form.optHospitality': 'Hospitality or Real Estate Platform',
        'form.optAutomation': 'AI Automation / Smart Chatbot',
        'form.optCorporate': 'Custom Corporate Website',
        'form.optCustom': 'Custom Web Application / Software',
        'form.detailsLabel': 'Project details & goals',
        'form.detailsPlaceholder': 'Your industry, whether you already have an existing site, and what features or AI automations you want to build...',
        'form.submit': 'Send inquiry',
        'form.sending': 'Sending inquiry...',
        'form.errEmpty': 'Please enter your name, email address, and a brief description of your project.',
        'form.okMsg': 'Inquiry received. I will get back to you via email within 24 hours.',
        'form.errNet': 'Could not send the form right now. Please email me directly at agustinpollanceo@gmail.com.',
        'footer.role': 'Full Stack Developer · Argentina',
        'footer.home': 'Home',
        'footer.work': 'Projects',
        'footer.email': 'Email'
    }
};

let currentLang = 'es';
try {
    const saved = localStorage.getItem('ap_lang');
    if (saved === 'en' || saved === 'es') currentLang = saved;
} catch {
    // ignore storage restrictions
}

function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || '';
}

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const lenis = initLenisSmoothScroll(prefersReducedMotion);
    initHeaderAndNav(lenis);
    initWebGLFluidShader(prefersReducedMotion);
    initHero3DPerspectiveRig(prefersReducedMotion);
    initStickyStackingCards(prefersReducedMotion);
    initMagneticMediaCursor(prefersReducedMotion);
    const refreshLedgerPreview = initClientLedger();
    initLanguageSwitcher(refreshLedgerPreview);
    initInquiryForm();
    initAnalyticsAndEvents();
});

// --------------------------------------------------------------------------
// 0. Instant ES / EN Bilingual Switcher
// --------------------------------------------------------------------------
function initLanguageSwitcher(refreshLedgerPreview) {
    const langGroup = document.getElementById('langSwitch');
    const langBtns = document.querySelectorAll('[data-lang-btn]');

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang === 'en' ? 'en' : 'es-AR';
        document.title = t('meta.title');

        if (langGroup) {
            langGroup.setAttribute('data-active-lang', lang);
        }

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const val = t(key);
            if (val) el.textContent = val;
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            const val = t(key);
            if (val) el.setAttribute('placeholder', val);
        });

        document.querySelectorAll('[data-summary-key]').forEach((row) => {
            const key = row.getAttribute('data-summary-key');
            const val = t(key);
            if (val) row.setAttribute('data-summary', val);
        });

        langBtns.forEach((btn) => {
            const active = btn.getAttribute('data-lang-btn') === lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });

        if (typeof refreshLedgerPreview === 'function') {
            refreshLedgerPreview();
        }

        try {
            localStorage.setItem('ap_lang', lang);
        } catch {
            // ignore storage restrictions
        }
    }

    langBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetLang = btn.getAttribute('data-lang-btn');
            if (targetLang && targetLang !== currentLang) {
                applyLanguage(targetLang);
            }
        });
    });

    applyLanguage(currentLang);
}

// --------------------------------------------------------------------------
// 1. Lenis Studio Smooth Inertial Scroll
// --------------------------------------------------------------------------
function initLenisSmoothScroll(prefersReducedMotion) {
    if (prefersReducedMotion.matches) return null;

    const lenis = new Lenis({
        lerp: 0.095,
        wheelMultiplier: 0.95,
        smoothWheel: true
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return lenis;
}

// --------------------------------------------------------------------------
// 2. Header Scroll State, Anchor Smooth Jump & Accessible Mobile Nav
// --------------------------------------------------------------------------
function initHeaderAndNav(lenis) {
    const header = document.getElementById('siteHeader');
    const menuToggle = document.getElementById('menuToggle');
    const primaryNav = document.getElementById('primaryNav');

    const syncHeader = () => {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });

    function isMobileNavMode() {
        return window.innerWidth <= 760;
    }

    function openMenu() {
        if (!primaryNav || !menuToggle || !isMobileNavMode()) return;
        primaryNav.classList.add('is-open');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('nav-locked');
        if (lenis) lenis.stop();
        const firstLink = primaryNav.querySelector('a');
        if (firstLink) firstLink.focus();
    }

    function closeMenu(returnFocus = false) {
        if (!primaryNav || !menuToggle) return;
        const wasOpen = primaryNav.classList.contains('is-open');
        primaryNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-locked');
        if (lenis) lenis.start();
        if (returnFocus && wasOpen) menuToggle.focus();
    }

    // Ensure menu starts closed by default at all breakpoints
    closeMenu(false);

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener('click', () => {
            if (primaryNav.classList.contains('is-open')) {
                closeMenu(true);
            } else {
                openMenu();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!primaryNav.classList.contains('is-open')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeMenu(true);
                return;
            }
            if (e.key === 'Tab') {
                const focusables = [menuToggle, ...Array.from(primaryNav.querySelectorAll('a, button'))];
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        document.addEventListener('click', (e) => {
            if (
                primaryNav.classList.contains('is-open') &&
                !primaryNav.contains(e.target) &&
                !menuToggle.contains(e.target)
            ) {
                closeMenu(false);
            }
        });

        window.addEventListener('resize', () => {
            if (!isMobileNavMode() && primaryNav.classList.contains('is-open')) {
                closeMenu(false);
            }
        }, { passive: true });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            e.preventDefault();
            closeMenu(false);

            if (lenis) {
                lenis.scrollTo(targetEl, { offset: -64 });
            } else {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// --------------------------------------------------------------------------
// 3. Custom Raw WebGL GLSL Interactive Fluid-Light & Film-Grain Shader
// --------------------------------------------------------------------------
function initWebGLFluidShader(prefersReducedMotion) {
    const canvas = document.getElementById('webglHeroCanvas');
    const heroSection = document.getElementById('inicio');
    if (!canvas || !heroSection) return;

    const gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        powerPreference: 'high-performance'
    });
    if (!gl) return;

    const vertexSrc = `
        attribute vec2 a_pos;
        void main() {
            gl_Position = vec4(a_pos, 0.0, 1.0);
        }
    `;

    const fragmentSrc = `
        precision mediump float;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_energy;

        float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
                mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
                u.y
            );
        }

        float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
            for (int i = 0; i < 3; i++) {
                v += a * noise(p);
                p = rot * p * 2.02;
                a *= 0.5;
            }
            return v;
        }

        void main() {
            vec2 uv = gl_FragCoord.xy / u_res.xy;
            vec2 aspect = vec2(u_res.x / u_res.y, 1.0);
            vec2 p = (uv - 0.5) * aspect * 2.1;
            vec2 m = (u_mouse - 0.5) * aspect * 2.1;

            vec2 toMouse = p - m;
            float dist = length(toMouse);
            float influence = exp(-dist * dist * 2.4);
            p -= toMouse * influence * (0.24 + u_energy * 0.28);

            float t = u_time * 0.14;
            vec2 q = vec2(
                fbm(p + vec2(0.0, 0.0) + t * 0.6),
                fbm(p + vec2(5.2, 1.3) - t * 0.5)
            );
            vec2 r = vec2(
                fbm(p + 3.2 * q + vec2(1.7, 9.2) + t * 0.45),
                fbm(p + 3.2 * q + vec2(8.3, 2.8) - t * 0.35)
            );

            float f = fbm(p + 2.6 * r);

            vec3 colVoid = vec3(0.024, 0.027, 0.039);
            vec3 colSlate = vec3(0.075, 0.096, 0.142);
            vec3 colWarm = vec3(0.847, 0.769, 0.651);

            vec3 col = mix(colVoid, colSlate, clamp(f * f * 2.4, 0.0, 1.0));
            float ridge = smoothstep(0.52, 0.88, f);
            col += colWarm * ridge * (0.09 + influence * 0.22);

            col += mix(colSlate, colWarm, 0.55) * influence * (0.14 + u_energy * 0.16);

            float grain = (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.022;
            col += grain;

            gl_FragColor = vec4(max(col, 0.0), 1.0);
        }
    `;

    function compile(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    const vs = compile(gl.VERTEX_SHADER, vertexSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentSrc);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uEnergy = gl.getUniformLocation(program, 'u_energy');

    let targetMouseX = 0.68;
    let targetMouseY = 0.52;
    let mouseX = 0.68;
    let mouseY = 0.52;
    let energy = 0;
    let isVisible = true;
    let rafId = null;
    const startTime = performance.now();

    const isLowPowerOrMobile =
        prefersReducedMotion.matches ||
        window.innerWidth <= 980 ||
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

    function resize() {
        const dpr = isLowPowerOrMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
        const w = Math.max(280, Math.floor(canvas.clientWidth * dpr));
        const h = Math.max(240, Math.floor(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
            gl.viewport(0, 0, w, h);
        }
    }

    window.addEventListener('pointermove', (e) => {
        if (isLowPowerOrMobile) return;
        const rect = heroSection.getBoundingClientRect();
        if (rect.bottom < 0) return;
        const nx = e.clientX / Math.max(1, window.innerWidth);
        const ny = 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height);
        const dx = nx - targetMouseX;
        const dy = ny - targetMouseY;
        energy = Math.min(1, energy + Math.hypot(dx, dy) * 3.5);
        targetMouseX = nx;
        targetMouseY = Math.min(1.2, Math.max(-0.2, ny));
    }, { passive: true });

    window.addEventListener('resize', resize, { passive: true });
    resize();

    let lastRender = 0;
    function renderFrame(now) {
        if (!isVisible) {
            rafId = null;
            return;
        }

        if (!isLowPowerOrMobile && now - lastRender < 32) {
            rafId = requestAnimationFrame(renderFrame);
            return;
        }
        lastRender = now;

        mouseX += (targetMouseX - mouseX) * 0.065;
        mouseY += (targetMouseY - mouseY) * 0.065;
        energy *= 0.94;

        const elapsed = isLowPowerOrMobile ? 2.5 : (now - startTime) * 0.001;

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uMouse, mouseX, mouseY);
        gl.uniform1f(uEnergy, energy);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!isLowPowerOrMobile) {
            rafId = requestAnimationFrame(renderFrame);
        } else {
            rafId = null;
        }
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                isVisible = entry.isIntersecting;
                if (isVisible && rafId === null) {
                    rafId = requestAnimationFrame(renderFrame);
                } else if (!isVisible && rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            });
        },
        { rootMargin: '100px' }
    );
    observer.observe(heroSection);

    rafId = requestAnimationFrame(renderFrame);
}

// --------------------------------------------------------------------------
// 4. Interactive 3D Perspective Stage
// --------------------------------------------------------------------------
function initHero3DPerspectiveRig(prefersReducedMotion) {
    const rig = document.getElementById('heroRig3D');
    const heroSection = document.getElementById('inicio');
    if (!rig || !heroSection) return;

    const planes = Array.from(rig.querySelectorAll('.stage-plane'));
    let order = [0, 1, 2];

    function applySlots() {
        planes.forEach((plane, idx) => {
            const slot = order.indexOf(idx);
            plane.setAttribute('data-slot', String(slot));
        });
    }
    applySlots();

    planes.forEach((plane, idx) => {
        plane.addEventListener('click', () => {
            const currentPos = order.indexOf(idx);
            if (currentPos === 0) {
                order.push(order.shift());
            } else {
                order = [idx, ...order.filter((item) => item !== idx)];
            }
            applySlots();
        });
    });

    if (prefersReducedMotion.matches) return;

    let targetRotX = 10;
    let targetRotY = -15;
    let curRotX = 10;
    let curRotY = -15;
    let rafId = null;

    function isCompactViewport() {
        return window.innerWidth <= 980;
    }

    function animateRig() {
        if (isCompactViewport()) {
            rig.style.transform = '';
            rafId = null;
            return;
        }

        curRotX += (targetRotX - curRotX) * 0.08;
        curRotY += (targetRotY - curRotY) * 0.08;

        const scrollY = Math.min(window.scrollY, 700);
        const scrollRatio = scrollY / 700;
        const dynamicX = curRotX - scrollRatio * 5;
        const dynamicY = curRotY + scrollRatio * 6;

        rig.style.transform = `rotateX(${dynamicX.toFixed(2)}deg) rotateY(${dynamicY.toFixed(2)}deg) rotateZ(1.8deg)`;

        if (
            Math.abs(targetRotX - curRotX) > 0.02 ||
            Math.abs(targetRotY - curRotY) > 0.02
        ) {
            rafId = requestAnimationFrame(animateRig);
        } else {
            rafId = null;
        }
    }

    function scheduleRig() {
        if (isCompactViewport()) {
            rig.style.transform = '';
            return;
        }
        if (rafId === null) rafId = requestAnimationFrame(animateRig);
    }

    heroSection.addEventListener('pointermove', (e) => {
        if (isCompactViewport()) return;
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

        targetRotY = -15 + nx * 13;
        targetRotX = 10 - ny * 10;

        rig.style.setProperty('--glare-x', `${Math.round((nx + 0.5) * 100)}%`);
        rig.style.setProperty('--glare-y', `${Math.round((ny + 0.5) * 100)}%`);

        scheduleRig();
    }, { passive: true });

    heroSection.addEventListener('pointerleave', () => {
        targetRotX = 10;
        targetRotY = -15;
        scheduleRig();
    });

    window.addEventListener('scroll', scheduleRig, { passive: true });
    window.addEventListener('resize', scheduleRig, { passive: true });
}

// --------------------------------------------------------------------------
// 5. 3D Sticky Stacking Cards Depth Physics
// --------------------------------------------------------------------------
function initStickyStackingCards(prefersReducedMotion) {
    const items = Array.from(document.querySelectorAll('.stack-item'));
    if (items.length < 2) return;

    const cards = items.map((item) => ({
        item,
        card: item.querySelector('.stack-card'),
        veil: item.querySelector('.stack-card-veil')
    }));

    let ticking = false;

    function updateStack() {
        ticking = false;
        if (prefersReducedMotion.matches || window.innerWidth <= 980) {
            cards.forEach(({ card, veil }) => {
                if (card) card.style.transform = '';
                if (veil) veil.style.opacity = '0';
            });
            return;
        }

        for (let i = 0; i < cards.length - 1; i++) {
            const current = cards[i];
            const next = cards[i + 1];
            if (!current.card || !next.item) continue;

            const currRect = current.card.getBoundingClientRect();
            const nextRect = next.item.getBoundingClientRect();

            const distanceToOverlap = nextRect.top - currRect.top;
            const cardH = Math.max(300, currRect.height);
            const overlap = 1 - Math.min(1, Math.max(0, (distanceToOverlap - 24) / cardH));

            if (overlap > 0.001) {
                const scale = 1 - overlap * 0.055;
                const lift = -overlap * 12;
                current.card.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
                if (current.veil) {
                    current.veil.style.opacity = (overlap * 0.52).toFixed(3);
                }
            } else {
                current.card.style.transform = 'translate3d(0, 0, 0) scale(1)';
                if (current.veil) current.veil.style.opacity = '0';
            }
        }
    }

    function onScrollOrResize() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateStack);
        }
    }

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateStack();
}

// --------------------------------------------------------------------------
// 6. Magnetic Media Cursor Pill over project visuals
// --------------------------------------------------------------------------
function initMagneticMediaCursor(prefersReducedMotion) {
    const cursor = document.getElementById('mediaCursor');
    const targets = document.querySelectorAll('[data-cursor-target]');
    if (!cursor || !targets.length || prefersReducedMotion.matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let active = false;
    let rafId = null;

    function tickCursor() {
        curX += (targetX - curX) * 0.2;
        curY += (targetY - curY) * 0.2;
        const scale = active ? 1 : 0.65;
        cursor.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale})`;

        if (active || Math.hypot(targetX - curX, targetY - curY) > 0.4) {
            rafId = requestAnimationFrame(tickCursor);
        } else {
            rafId = null;
        }
    }

    window.addEventListener('pointermove', (e) => {
        if (window.innerWidth <= 980) return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (active && rafId === null) {
            rafId = requestAnimationFrame(tickCursor);
        }
    }, { passive: true });

    targets.forEach((el) => {
        el.addEventListener('pointerenter', (e) => {
            if (window.innerWidth <= 980) return;
            curX = e.clientX;
            curY = e.clientY;
            targetX = e.clientX;
            targetY = e.clientY;
            active = true;
            cursor.classList.add('is-visible');
            if (rafId === null) rafId = requestAnimationFrame(tickCursor);
        });
        el.addEventListener('pointerleave', () => {
            active = false;
            cursor.classList.remove('is-visible');
        });
    });
}

// --------------------------------------------------------------------------
// 7. Interactive Production Client Archive
// --------------------------------------------------------------------------
function initClientLedger() {
    const rows = Array.from(document.querySelectorAll('.ledger-row'));
    const tabs = Array.from(document.querySelectorAll('.filter-tab'));
    const previewLink = document.getElementById('ledgerPreviewLink');
    const previewBarUrl = document.getElementById('ledgerPreviewBarUrl');
    const previewImg = document.getElementById('ledgerPreviewImage');
    const previewTitle = document.getElementById('ledgerPreviewTitle');
    const previewDomain = document.getElementById('ledgerPreviewDomain');
    const previewSummary = document.getElementById('ledgerPreviewSummary');

    if (!rows.length) return null;

    let currentRow = rows[0];

    function highlightRow(row) {
        currentRow = row;
        rows.forEach((r) => r.classList.toggle('is-highlighted', r === row));
        const thumb = row.querySelector('.ledger-thumb');
        const nameEl = row.querySelector('.row-name');
        const domainEl = row.querySelector('.row-domain');
        const summaryKey = row.getAttribute('data-summary-key');
        const summary = summaryKey ? t(summaryKey) : (row.getAttribute('data-summary') || '');
        const href = row.getAttribute('href') || '#';

        if (previewLink) previewLink.setAttribute('href', href);
        if (previewImg && thumb) {
            const resolvedSrc = thumb.currentSrc || thumb.src;
            if (resolvedSrc && previewImg.src !== resolvedSrc) {
                previewImg.src = resolvedSrc;
                previewImg.alt = thumb.alt || '';
            }
        }
        if (previewTitle && nameEl) previewTitle.textContent = nameEl.textContent;
        if (previewDomain && domainEl) previewDomain.textContent = domainEl.textContent;
        if (previewBarUrl && domainEl) previewBarUrl.textContent = domainEl.textContent;
        if (previewSummary) previewSummary.textContent = summary;
    }

    rows.forEach((row) => {
        row.addEventListener('pointerenter', () => highlightRow(row));
        row.addEventListener('focus', () => highlightRow(row));
    });

    highlightRow(rows[0]);

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const sector = tab.getAttribute('data-sector') || 'all';
            tabs.forEach((t) => {
                const selected = t === tab;
                t.classList.toggle('is-selected', selected);
                t.setAttribute('aria-pressed', String(selected));
            });

            let firstVisible = null;
            rows.forEach((row) => {
                const match = sector === 'all' || row.getAttribute('data-sector') === sector;
                row.hidden = !match;
                if (match && !firstVisible) firstVisible = row;
            });

            if (firstVisible) highlightRow(firstVisible);
        });
    });

    return () => {
        if (currentRow) highlightRow(currentRow);
    };
}

// --------------------------------------------------------------------------
// 8. Project Consultation Form (Formspree ID: mlgypren)
// --------------------------------------------------------------------------
function initInquiryForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitInquiryBtn');
    const feedback = document.getElementById('contactFormFeedback');
    const FORMSPREE_ID = 'mlgypren';

    if (!form || !submitBtn || !feedback) return;

    const nameInput = document.getElementById('clientName');
    const emailInput = document.getElementById('clientEmail');
    const detailsInput = document.getElementById('projectDetails');
    const nameErr = document.getElementById('clientNameError');
    const emailErr = document.getElementById('clientEmailError');
    const detailsErr = document.getElementById('projectDetailsError');

    function setFieldError(input, errEl, msg) {
        if (!input || !errEl) return;
        if (msg) {
            input.setAttribute('aria-invalid', 'true');
            errEl.textContent = msg;
            errEl.hidden = false;
        } else {
            input.removeAttribute('aria-invalid');
            errEl.textContent = '';
            errEl.hidden = true;
        }
    }

    [
        [nameInput, nameErr],
        [emailInput, emailErr],
        [detailsInput, detailsErr]
    ].forEach(([inp, err]) => {
        if (inp) {
            inp.addEventListener('input', () => setFieldError(inp, err, ''));
        }
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        feedback.hidden = true;
        feedback.className = 'form-feedback';

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        let firstInvalid = null;

        if (!nameInput.value.trim()) {
            const msg = currentLang === 'en' ? 'Enter your name or company.' : 'Ingresá tu nombre o empresa.';
            setFieldError(nameInput, nameErr, msg);
            firstInvalid = firstInvalid || nameInput;
        } else {
            setFieldError(nameInput, nameErr, '');
        }

        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            const msg = currentLang === 'en' ? 'Enter a valid email address.' : 'Ingresá un correo electrónico válido.';
            setFieldError(emailInput, emailErr, msg);
            firstInvalid = firstInvalid || emailInput;
        } else {
            setFieldError(emailInput, emailErr, '');
        }

        if (!detailsInput.value.trim() || detailsInput.value.trim().length < 10) {
            const msg = currentLang === 'en' ? 'Tell me briefly what you need (at least 10 characters).' : 'Contame brevemente qué necesitás (mínimo 10 caracteres).';
            setFieldError(detailsInput, detailsErr, msg);
            firstInvalid = firstInvalid || detailsInput;
        } else {
            setFieldError(detailsInput, detailsErr, '');
        }

        if (firstInvalid) {
            feedback.textContent = t('form.errEmpty');
            feedback.classList.add('is-error');
            feedback.hidden = false;
            firstInvalid.focus();
            return;
        }

        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
        submitBtn.textContent = t('form.sending');

        try {
            const formData = new FormData(form);
            const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                method: 'POST',
                body: formData,
                headers: { Accept: 'application/json' }
            });

            if (response.ok) {
                form.reset();
                feedback.textContent = t('form.okMsg');
                feedback.classList.add('is-success');
                feedback.hidden = false;
                trackConversionEvent('submit_form', {
                    project_type: formData.get('project_type') || 'unknown'
                });
            } else {
                throw new Error('Form submission failed');
            }
        } catch {
            feedback.textContent = t('form.errNet');
            feedback.classList.add('is-error');
            feedback.hidden = false;
        } finally {
            submitBtn.disabled = false;
            submitBtn.removeAttribute('aria-busy');
            submitBtn.textContent = t('form.submit');
        }
    });
}

// --------------------------------------------------------------------------
// 9. GA4 + Meta Pixel Conversion Instrumentation
//    TODO: Replace GA4_MEASUREMENT_ID ('') and META_PIXEL_ID ('') with real IDs
// --------------------------------------------------------------------------
const GA4_MEASUREMENT_ID = ''; // TODO: e.g. 'G-XXXXXXXXXX'
const META_PIXEL_ID = '';      // TODO: e.g. '123456789012345'

function trackConversionEvent(eventName, params = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });

    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
    }

    if (typeof window.fbq === 'function') {
        const metaMap = {
            click_whatsapp: 'Contact',
            click_tel: 'Contact',
            submit_form: 'Lead',
            click_presupuesto: 'InitiateCheckout',
            view_project: 'ViewContent'
        };
        window.fbq('track', metaMap[eventName] || 'CustomEvent', params);
    }
}

function initAnalyticsAndEvents() {
    const dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1';

    if (!dnt && GA4_MEASUREMENT_ID) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag() { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', GA4_MEASUREMENT_ID);

        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
        document.head.appendChild(gaScript);
    }

    if (!dnt && META_PIXEL_ID) {
        !(function (f, b, e, v, n, t, s) {
            if (f.fbq) return;
            n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n;
            n.push = n;
            n.loaded = true;
            n.version = '2.0';
            n.queue = [];
            t = b.createElement(e);
            t.async = true;
            t.src = v;
            s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', META_PIXEL_ID);
        window.fbq('track', 'PageView');
    }

    document.querySelectorAll('[data-track-event]').forEach((el) => {
        el.addEventListener('click', () => {
            const ev = el.getAttribute('data-track-event');
            if (ev) {
                trackConversionEvent(ev, {
                    link_url: el.getAttribute('href') || '',
                    label: (el.textContent || '').trim().slice(0, 60)
                });
            }
        });
    });

    // Also track primary presupuesto CTAs on home
    document.querySelectorAll('a[href="#contacto"], a[href="/#contacto"]').forEach((el) => {
        if (!el.hasAttribute('data-track-event')) {
            el.addEventListener('click', () => {
                trackConversionEvent('click_presupuesto', {
                    label: (el.textContent || '').trim().slice(0, 60)
                });
            });
        }
    });
}
