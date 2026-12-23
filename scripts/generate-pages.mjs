import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:\\Users\\pepo\\.gemini\\antigravity\\scratch\\portfolio-agustin';
const BASE = 'https://agustinpollan.vercel.app';

const PROJECTS = [
  {
    slug: 'horacio-loria-propiedades',
    name: 'Horacio Loria Propiedades',
    domain: 'horacioloriainmobiliaria.com.ar',
    url: 'https://horacioloriainmobiliaria.com.ar/',
    sector: 'Inmobiliaria & Alquileres Temporales',
    location: 'Necochea y Quequén',
    img: 'horacio-loria-propiedades-necochea',
    alt: 'Captura del portal inmobiliario Horacio Loria Propiedades en Necochea y Quequén',
    serviceSlug: 'reservas-hoteles-inmobiliarias',
    serviceName: 'Sistemas de reserva para hoteles e inmobiliarias',
    stack: ['React', 'TypeScript', 'Express API', 'Prisma ORM', 'PostgreSQL'],
    panel: 'Panel administrativo privado con autenticación JWT para alta, edición y carga de fotos de propiedades.',
    problem: 'Centraliza alquileres temporales y ventas en Necochea y Quequén con buscador por fechas, huéspedes, zona y tipología para recibir consultas calificadas sin intermediarios.',
    title: 'Horacio Loria Propiedades — Caso Web | Agustín Pollán',
    desc: 'Desarrollo full-stack para Horacio Loria Propiedades en Necochea y Quequén: buscador por fechas, zona y panel propio.'
  },
  {
    slug: 'hotel-3-reyes',
    name: 'Hotel 3 Reyes',
    domain: 'tresreyeshotel.com.ar',
    url: 'https://tresreyeshotel.com.ar/',
    sector: 'Hotelería Boutique',
    location: 'Necochea',
    img: 'hotel-tres-reyes-necochea',
    alt: 'Captura del motor de reservas directas de Hotel 3 Reyes en Necochea',
    serviceSlug: 'reservas-hoteles-inmobiliarias',
    serviceName: 'Sistemas de reserva para hoteles e inmobiliarias',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Neon Postgres', 'Tailwind CSS'],
    panel: 'Gestión de tarifas, disponibilidad y consultas directas sincronizadas en base de datos.',
    problem: 'Convierte búsquedas locales en consultas directas de check-in, check-out y cantidad de huéspedes sin ceder comisiones a portales externos.',
    title: 'Hotel 3 Reyes Necochea — Caso Web | Agustín Pollán',
    desc: 'Plataforma editorial y motor de consulta directa para Hotel 3 Reyes en Necochea con Next.js y Supabase.'
  },
  {
    slug: 'nfg-voiceover',
    name: 'NFG Voiceover',
    domain: 'nfgvoiceover.com.ar',
    url: 'https://nfgvoiceover.com.ar/',
    sector: 'Producción Audiovisual',
    location: 'Argentina / Internacional',
    img: 'nfg-voiceover-estudio',
    alt: 'Captura del sitio web bilingüe de NFG Voiceover',
    serviceSlug: 'software-a-medida',
    serviceName: 'Aplicaciones web y software a medida',
    stack: ['React', 'TypeScript', 'Neon Postgres', 'Vercel Blob'],
    panel: 'Panel privado para subir demos de audio, videos y actualizar el portfolio bilingüe ES/EN.',
    problem: 'Permite a productoras y agencias escuchar demos en alta fidelidad vía streaming y solicitar sesiones en español o inglés.',
    title: 'NFG Voiceover — Caso Web Bilingüe | Agustín Pollán',
    desc: 'Plataforma bilingüe ES/EN con reproductor de demos en la nube y agenda de sesiones para locutor comercial.'
  },
  {
    slug: 'grand-line-tcg',
    name: 'Grand Line TCG',
    domain: 'grandlinetcg.com.ar',
    url: 'https://grandlinetcg.com.ar/',
    sector: 'E-Commerce Especializado',
    location: 'Recoleta, CABA',
    img: 'grand-line-tcg-argentina',
    alt: 'Captura de la tienda online Grand Line TCG Argentina',
    serviceSlug: 'ecommerce',
    serviceName: 'E-Commerce y catálogos con stock real',
    stack: ['React', 'TypeScript', 'Supabase', 'Neon Postgres'],
    panel: 'Panel de inventario unitario con actualización automática de cotización USD a ARS.',
    problem: 'Resuelve la venta de cartas coleccionables únicas y preventas con control estricto de stock en tiempo real y conversión bimonetaria.',
    title: 'Grand Line TCG — Caso E-Commerce | Agustín Pollán',
    desc: 'E-commerce especializado en TCG con stock unitario en tiempo real y cotización automática USD/ARS.'
  },
  {
    slug: 'hotel-los-mirasoles',
    name: 'Hotel Los Mirasoles',
    domain: 'hotellosmirasoles.com.ar',
    url: 'https://hotellosmirasoles.com.ar/',
    sector: 'Hotelería & Turismo',
    location: 'Necochea',
    img: 'hotel-los-mirasoles-necochea',
    alt: 'Captura del cotizador de estadías de Hotel Los Mirasoles en Necochea',
    serviceSlug: 'reservas-hoteles-inmobiliarias',
    serviceName: 'Sistemas de reserva para hoteles e inmobiliarias',
    stack: ['React', 'TypeScript', 'Neon Postgres', 'Tailwind CSS'],
    panel: 'Administración de temporadas, habitaciones familiares y consultas de disponibilidad.',
    problem: 'Presenta habitaciones matrimoniales, triples y cuádruples con cotizador interactivo de estadías y SEO local en Necochea.',
    title: 'Hotel Los Mirasoles Necochea — Caso Web | Agustín Pollán',
    desc: 'Sitio institucional y cotizador online de estadías para Hotel Los Mirasoles en Necochea.'
  },
  {
    slug: 'suplementos-top-recoleta',
    name: 'Suplementos Top Recoleta',
    domain: 'suplementostop.com.ar',
    url: 'https://suplementostop.com.ar/',
    sector: 'E-Commerce',
    location: 'Recoleta, CABA',
    img: 'suplementos-top-recoleta',
    alt: 'Captura de la tienda online Suplementos Top Recoleta',
    serviceSlug: 'ecommerce',
    serviceName: 'E-Commerce y catálogos con stock real',
    stack: ['React', 'TypeScript', 'Supabase', 'Neon Postgres'],
    panel: 'Panel de stock, precios y reglas de descuento por transferencia o cuotas.',
    problem: 'Optimiza pedidos con retiro en el día en Recoleta y envíos nacionales mediante buscador instantáneo y stock real.',
    title: 'Suplementos Top Recoleta — Caso E-Commerce | Agustín Pollán',
    desc: 'Tienda online de suplementos deportivos en Recoleta con buscador predictivo, stock real y promociones.'
  },
  {
    slug: 'dyd-hotel',
    name: 'DYD Hotel',
    domain: 'dydhotel.com.ar',
    url: 'https://dydhotel.com.ar/',
    sector: 'Hotelería',
    location: 'Villa Díaz Vélez, Necochea',
    img: 'dyd-hotel-necochea',
    alt: 'Captura del sitio web de reservas directas de DYD Hotel en Necochea',
    serviceSlug: 'reservas-hoteles-inmobiliarias',
    serviceName: 'Sistemas de reserva para hoteles e inmobiliarias',
    stack: ['React', 'TypeScript', 'Supabase', 'Framer Motion'],
    panel: 'Gestión de categorías de habitaciones y tarifas directas en Supabase.',
    problem: 'Ofrece reserva directa sin comisiones a pasos de la playa y Calle 83 con selector claro de fechas y categorías.',
    title: 'DYD Hotel Necochea — Caso Web | Agustín Pollán',
    desc: 'Plataforma web para DYD Hotel en Villa Díaz Vélez, Necochea, con consulta directa sin comisiones.'
  },
  {
    slug: 'alta-mare-hotel',
    name: 'Alta Mare Hotel & Suites',
    domain: 'hotelaltamare.com.ar',
    url: 'https://hotelaltamare.com.ar/',
    sector: 'Hotelería Frente al Mar',
    location: 'Necochea',
    img: 'alta-mare-hotel-necochea',
    alt: 'Captura del sitio web de Alta Mare Hotel y Suites en Necochea',
    serviceSlug: 'reservas-hoteles-inmobiliarias',
    serviceName: 'Sistemas de reserva para hoteles e inmobiliarias',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'SEO Local'],
    panel: 'Gestor de contenidos estático y formularios directos de disponibilidad.',
    problem: 'Destaca habitaciones con hidromasaje y microcine a 30 metros del mar con carga instantánea y datos estructurados Hotel.',
    title: 'Alta Mare Hotel & Suites — Caso Web | Agustín Pollán',
    desc: 'Sitio web y canal de reservas directas para Alta Mare Hotel & Suites frente al mar en Necochea.'
  },
  {
    slug: 'azkaban-store',
    name: 'Azkaban Store',
    domain: 'azkabanstore.com.ar',
    url: 'https://azkabanstore.com.ar/',
    sector: 'E-Commerce Indumentaria',
    location: 'San Martín / Argentina',
    img: 'azkaban-store-indumentaria',
    alt: 'Captura del catálogo online Azkaban Store',
    serviceSlug: 'ecommerce',
    serviceName: 'E-Commerce y catálogos con stock real',
    stack: ['React', 'Vite', 'React Router'],
    panel: 'Catálogo estructurado por colecciones, talles y variantes.',
    problem: 'Simplifica la compra móvil de buzos, remeras y conjuntos con selector de talles y envíos nacionales.',
    title: 'Azkaban Store — Caso E-Commerce | Agustín Pollán',
    desc: 'Tienda online de indumentaria deportiva y streetwear con variantes por talle y envíos a todo el país.'
  },
  {
    slug: 'jokers-suplementos',
    name: "Joker's Suplementos",
    domain: 'jokerssuplementosdeportivos.com.ar',
    url: 'https://www.jokerssuplementosdeportivos.com.ar/',
    sector: 'E-Commerce',
    location: 'Ensenada, Berisso y La Plata',
    img: 'jokers-suplementos-deportivos',
    alt: "Captura de la tienda Joker's Suplementos Deportivos",
    serviceSlug: 'ecommerce',
    serviceName: 'E-Commerce y catálogos con stock real',
    stack: ['React 19', 'Vite', 'Firebase'],
    panel: 'Panel administrativo en la nube con Firebase para stock, precios y combos.',
    problem: 'Atiende ventas minoristas y combos en Ensenada, Berisso y La Plata con carrito persistente y carga veloz.',
    title: "Joker's Suplementos — Caso E-Commerce | Agustín Pollán",
    desc: "Tienda online para Joker's Suplementos Deportivos en La Plata, Berisso y Ensenada con Firebase."
  },
  {
    slug: 'suplementos-chivilcoy',
    name: 'Suplementos Chivilcoy',
    domain: 'suplementoschivil.com.ar',
    url: 'https://suplementoschivil.com.ar/',
    sector: 'E-Commerce',
    location: 'Chivilcoy, Buenos Aires',
    img: 'suplementos-chivilcoy',
    alt: 'Captura de la tienda online Suplementos Chivilcoy',
    serviceSlug: 'ecommerce',
    serviceName: 'E-Commerce y catálogos con stock real',
    stack: ['React', 'Vite', 'Supabase'],
    panel: 'Sincronización de stock, marcas y categorías en Supabase.',
    problem: 'Permite filtrar suplementos por objetivo físico y consultar disponibilidad real en el día en Chivilcoy.',
    title: 'Suplementos Chivilcoy — Caso E-Commerce | Agustín Pollán',
    desc: 'E-commerce de nutrición deportiva en Chivilcoy sincronizado en tiempo real con Supabase.'
  },
  {
    slug: 'emiliano-custom-shop',
    name: 'Emiliano Custom Shop',
    domain: 'emilianocustomshop.com.ar',
    url: 'https://www.emilianocustomshop.com.ar/',
    sector: 'E-Commerce Automotriz',
    location: 'Bernardo de Irigoyen, Misiones',
    img: 'emiliano-custom-shop',
    alt: 'Captura de la tienda online Emiliano Custom Shop',
    serviceSlug: 'ecommerce',
    serviceName: 'E-Commerce y catálogos con stock real',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    panel: 'Catálogo mayorista y minorista con categorías de detailing e iluminación LED.',
    problem: 'Ordena miles de referencias de estética vehicular e iluminación LED para venta minorista y mayorista a todo el país.',
    title: 'Emiliano Custom Shop — Caso E-Commerce | Agustín Pollán',
    desc: 'E-commerce oficial de estética vehicular, detailing e iluminación LED con catálogo minorista y mayorista.'
  }
];

const SERVICES = [
  {
    slug: 'ecommerce',
    name: 'E-Commerce y catálogos con stock real',
    title: 'Desarrollo de Tiendas Online y E-Commerce | Agustín Pollán',
    desc: 'Tiendas online a medida con control de stock real, variantes, precios USD/ARS y panel propio sin comisiones por venta.',
    summary: 'Construimos tiendas veloces pensadas para recibir tráfico de campañas sin caídas ni demoras, con inventario sincronizado en base de datos y panel administrativo simple.',
    bullets: [
      'Stock real en tiempo real en PostgreSQL / Supabase o Firebase',
      'Variantes por talle, sabor o presentación y precios bimonetarios',
      'Reglas de descuento por transferencia o cuotas sin comisiones por venta',
      'Diseño orientado a celulares para maximizar conversión'
    ],
    projects: ['grand-line-tcg', 'suplementos-top-recoleta', 'emiliano-custom-shop']
  },
  {
    slug: 'reservas-hoteles-inmobiliarias',
    name: 'Sistemas de reserva para hoteles e inmobiliarias',
    title: 'Webs y Reservas para Hoteles e Inmobiliarias | Agustín Pollán',
    desc: 'Canales propios de consulta y reserva directa para hoteles e inmobiliarias en Necochea, Quequén y Argentina.',
    summary: 'Transformamos búsquedas orgánicas en consultas y reservas directas sin ceder entre un 15% y un 20% de comisión a portales intermediarios.',
    bullets: [
      'Cotizadores de estadía por fechas, huéspedes y categoría de habitación',
      'Buscadores de propiedades por zona, capacidad y temporada',
      'SEO local técnico con datos estructurados Hotel / RealEstate',
      'Panel privado para actualizar tarifas, temporadas y galerías'
    ],
    projects: ['horacio-loria-propiedades', 'hotel-3-reyes', 'hotel-los-mirasoles']
  },
  {
    slug: 'software-a-medida',
    name: 'Aplicaciones web y software a medida',
    title: 'Software Comercial y Web Apps a Medida | Agustín Pollán',
    desc: 'Desarrollo Full Stack de portales autogestionables, paneles administrativos y plataformas web a medida en Argentina.',
    summary: 'Cuando una plantilla o enlatado queda corto, diseñamos e implementamos plataformas completas alrededor de tu operación diaria.',
    bullets: [
      'Frontend rápido en React, Next.js y TypeScript',
      'APIs REST seguras, autenticación JWT y control de roles',
      'Bases de datos relacionales PostgreSQL / Prisma ORM',
      'Streaming multimedia y almacenamiento optimizado en la nube'
    ],
    projects: ['nfg-voiceover', 'horacio-loria-propiedades', 'jokers-suplementos']
  },
  {
    slug: 'automatizacion-ia-chatbots',
    name: 'Automatización con IA, agentes y chatbots',
    title: 'Automatización con IA y Chatbots Comerciales | Agustín Pollán',
    desc: 'Chatbots inteligentes y flujos automatizados integrados a tu web, agenda y stock para atender clientes las 24 horas.',
    summary: 'Asistentes conversacionales con inteligencia artificial conectados directamente a tu catálogo, disponibilidad o agenda para responder y calificar consultas en segundos.',
    bullets: [
      'Respuestas automáticas 24/7 con información real de tu negocio',
      'Consulta de stock, precios o disponibilidad de fechas en vivo',
      'Calificación automática de leads antes de pasarlos a tu equipo',
      'Integración directa con formularios, correo y base de datos'
    ],
    projects: ['horacio-loria-propiedades', 'hotel-3-reyes', 'suplementos-top-recoleta']
  }
];

function headHtml({ title, desc, canonical, lang = 'es-AR', alternates = [], jsonLd }) {
  const altTags = alternates
    .map((a) => `    <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`)
    .join('\n');
  return `<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <meta name="description" content="${desc}">
    <meta name="theme-color" content="#06070a">
    <link rel="canonical" href="${canonical}">
${altTags ? altTags + '\n' : ''}    <link rel="icon" href="/favicon.ico" sizes="32x32">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_AR'}">
    <meta property="og:site_name" content="Agustín Pollán">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${desc}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${BASE}/og-image.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${desc}">
    <meta name="twitter:image" content="${BASE}/og-image.jpg">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/style.css">
    ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>`;
}

function headerHtml(activeLang = 'es', switchHref = '/en') {
  const isEn = activeLang === 'en';
  return `<header class="site-header is-scrolled" id="siteHeader">
        <div class="shell header-inner">
            <a href="${isEn ? '/en' : '/'}" class="wordmark">Agustín Pollán</a>
            <div class="header-controls">
                <nav class="primary-nav" id="primaryNav" aria-label="${isEn ? 'Main navigation' : 'Navegación principal'}">
                    <a href="${isEn ? '/en#trabajos' : '/proyectos'}">${isEn ? 'Projects' : 'Proyectos'}</a>
                    <a href="${isEn ? '/en#capacidades' : '/servicios'}">${isEn ? 'Services' : 'Servicios'}</a>
                    <a href="${isEn ? '/en#proceso' : '/proceso'}">${isEn ? 'Process' : 'Proceso'}</a>
                    <a href="${isEn ? '/en#contacto' : '/#contacto'}" class="nav-cta">${isEn ? 'Start a project' : 'Consultar proyecto'}</a>
                </nav>
                <a href="${switchHref}" class="lang-segmented" aria-label="Switch language / Cambiar idioma" data-active-lang="${activeLang}">
                    <span class="lang-thumb" aria-hidden="true"></span>
                    <span class="lang-seg-btn ${!isEn ? 'is-active' : ''}" style="display:flex;align-items:center;justify-content:center;">ES</span>
                    <span class="lang-seg-btn ${isEn ? 'is-active' : ''}" style="display:flex;align-items:center;justify-content:center;">EN</span>
                </a>
                <button class="menu-toggle" id="menuToggle" type="button" aria-expanded="false" aria-controls="primaryNav" aria-label="${isEn ? 'Open menu' : 'Abrir menú'}">
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
    </header>`;
}

function footerHtml(isEn = false) {
  return `<footer class="site-footer">
        <div class="shell footer-inner">
            <div>
                <strong class="footer-brand">Agustín Pollán</strong>
                <p class="footer-note">Full Stack Developer · Necochea &amp; Quequén, Argentina</p>
            </div>
            <div class="footer-links">
                <a href="${isEn ? '/en' : '/'}">${isEn ? 'Home' : 'Inicio'}</a>
                <a href="/proyectos">${isEn ? 'Projects' : 'Proyectos'}</a>
                <a href="/servicios">${isEn ? 'Services' : 'Servicios'}</a>
                <a href="/necochea">Necochea</a>
                <a href="/quequen">Quequén</a>
                <a href="mailto:agustinpollanceo@gmail.com">${isEn ? 'Email' : 'Correo'}</a>
            </div>
        </div>
    </footer>
    <script type="module" src="/app.js"></script>`;
}

function pictureTag(slug, alt, sizes = '(max-width: 900px) 92vw, 45vw', eager = false) {
  return `<picture>
    <source type="image/avif" srcset="/img/${slug}-480.avif 480w, /img/${slug}-800.avif 800w, /img/${slug}-1280.avif 1280w" sizes="${sizes}">
    <source type="image/webp" srcset="/img/${slug}-480.webp 480w, /img/${slug}-800.webp 800w, /img/${slug}-1280.webp 1280w" sizes="${sizes}">
    <img src="/img/${slug}-800.webp" alt="${alt}" ${eager ? 'fetchpriority="high" decoding="sync"' : 'loading="lazy" decoding="async"'} width="1280" height="800">
</picture>`;
}

function writePage(relPath, html) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, 'utf8');
}

// 1. /servicios/index.html
writePage('servicios/index.html', `<!DOCTYPE html>
<html lang="es-AR">
${headHtml({
  title: 'Servicios de Desarrollo Web e IA | Agustín Pollán',
  desc: 'Tiendas online con stock real, sistemas de reserva directa para hoteles e inmobiliarias, software a medida y automatización con IA.',
  canonical: `${BASE}/servicios`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${BASE}/servicios` }
    ]
  }
})}
<body>
${headerHtml('es', '/en')}
<main>
  <section class="subpage-hero" aria-label="Servicios">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>/</span><span>Servicios</span></nav>
      <h1 class="hero-headline">Servicios de desarrollo web y automatización</h1>
      <p class="hero-subcopy">Soluciones diseñadas a medida sin plantillas genéricas ni comisiones mensuales sobre tus ventas.</p>
    </div>
  </section>
  <section class="section-block">
    <div class="shell subpage-grid">
      ${SERVICES.map((s) => `
      <article class="subpage-card">
        <h2>${s.name}</h2>
        <p>${s.summary}</p>
        <a href="/servicios/${s.slug}" class="stack-link">Ver alcance y casos reales</a>
      </article>`).join('')}
    </div>
  </section>
</main>
${footerHtml(false)}
</body>
</html>`);

// 2. /servicios/<slug>/index.html
for (const s of SERVICES) {
  const linkedProjects = PROJECTS.filter((p) => s.projects.includes(p.slug));
  writePage(`servicios/${s.slug}/index.html`, `<!DOCTYPE html>
<html lang="es-AR">
${headHtml({
  title: s.title,
  desc: s.desc,
  canonical: `${BASE}/servicios/${s.slug}`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.name,
        description: s.desc,
        provider: { '@type': 'Person', name: 'Agustín Pollán', url: `${BASE}/` },
        areaServed: ['Necochea', 'Quequén', 'Argentina']
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${BASE}/servicios` },
          { '@type': 'ListItem', position: 3, name: s.name, item: `${BASE}/servicios/${s.slug}` }
        ]
      }
    ]
  }
})}
<body>
${headerHtml('es', '/en')}
<main>
  <section class="subpage-hero" aria-label="${s.name}">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>/</span><a href="/servicios">Servicios</a><span>/</span><span>${s.name}</span></nav>
      <h1 class="hero-headline">${s.name}</h1>
      <p class="hero-subcopy">${s.summary}</p>
      <div class="hero-actions">
        <a href="/#contacto" class="btn-primary" data-track-event="click_presupuesto">Solicitar presupuesto</a>
        <a href="/proyectos" class="btn-secondary">Ver todos los proyectos</a>
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="shell detail-layout">
      <div>
        <h2 class="section-heading" style="margin-bottom:24px;">Qué incluye la solución</h2>
        <div class="capabilities-stack">
          ${s.bullets.map((b) => `<div class="capability-block"><p style="margin:0;color:var(--text-primary);">${b}</p></div>`).join('')}
        </div>
      </div>
      <div>
        <h2 class="section-heading" style="margin-bottom:24px;">Casos reales relacionados</h2>
        <div class="stack-deck" style="gap:20px;">
          ${linkedProjects.map((p) => `
          <article class="subpage-card">
            <div class="subpage-card-media">${pictureTag(p.img, p.alt)}</div>
            <h3>${p.name}</h3>
            <p>${p.problem}</p>
            <a href="/proyectos/${p.slug}" class="stack-link">Ver detalle del proyecto</a>
          </article>`).join('')}
        </div>
      </div>
    </div>
  </section>
</main>
${footerHtml(false)}
</body>
</html>`);
}

// 3. /proyectos/index.html
writePage('proyectos/index.html', `<!DOCTYPE html>
<html lang="es-AR">
${headHtml({
  title: 'Proyectos y Clientes en Vivo | Agustín Pollán',
  desc: 'Portfolio de 12 plataformas comerciales reales en producción: e-commerce, hoteles, inmobiliarias y plataformas a medida.',
  canonical: `${BASE}/proyectos`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Proyectos', item: `${BASE}/proyectos` }
    ]
  }
})}
<body>
${headerHtml('es', '/en')}
<main>
  <section class="subpage-hero" aria-label="Proyectos reales">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>/</span><span>Proyectos</span></nav>
      <h1 class="hero-headline">Proyectos comerciales en producción</h1>
      <p class="hero-subcopy">12 plataformas con dominio propio desarrolladas para comercios, hoteles, inmobiliarias y estudios profesionales.</p>
    </div>
  </section>
  <section class="section-block">
    <div class="shell subpage-grid">
      ${PROJECTS.map((p, idx) => `
      <article class="subpage-card">
        <div class="subpage-card-media">${pictureTag(p.img, p.alt, '(max-width: 900px) 92vw, 45vw', idx === 0)}</div>
        <div class="stack-top-meta">
          <span class="stack-category">${p.sector}</span>
          <span class="stack-domain">${p.domain}</span>
        </div>
        <h2>${p.name}</h2>
        <p>${p.problem}</p>
        <div class="stack-deliverables">${p.stack.map((st) => `<span>${st}</span>`).join('')}</div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:6px;">
          <a href="/proyectos/${p.slug}" class="stack-link">Ver ficha técnica</a>
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="stack-link" data-track-event="view_project">Visitar sitio</a>
        </div>
      </article>`).join('')}
    </div>
  </section>
</main>
${footerHtml(false)}
</body>
</html>`);

// 4. /proyectos/<slug>/index.html
for (const p of PROJECTS) {
  writePage(`proyectos/${p.slug}/index.html`, `<!DOCTYPE html>
<html lang="es-AR">
${headHtml({
  title: p.title,
  desc: p.desc,
  canonical: `${BASE}/proyectos/${p.slug}`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Proyectos', item: `${BASE}/proyectos` },
      { '@type': 'ListItem', position: 3, name: p.name, item: `${BASE}/proyectos/${p.slug}` }
    ]
  }
})}
<body>
${headerHtml('es', '/en')}
<main>
  <section class="subpage-hero" aria-label="${p.name}">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>/</span><a href="/proyectos">Proyectos</a><span>/</span><span>${p.name}</span></nav>
      <div class="stack-top-meta" style="margin-bottom:14px;">
        <span class="stack-category">${p.sector} · ${p.location}</span>
        <span class="stack-domain">${p.domain}</span>
      </div>
      <h1 class="hero-headline">${p.name}</h1>
      <p class="hero-subcopy">${p.problem}</p>
      <div class="hero-actions">
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-primary" data-track-event="view_project">Visitar sitio en vivo</a>
        <a href="/#contacto" class="btn-secondary" data-track-event="click_presupuesto">Quiero un proyecto similar</a>
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="shell detail-layout">
      <div class="viewport-frame">
        <div class="viewport-bar" aria-hidden="true">
          <span class="plane-dots"><i></i><i></i><i></i></span>
          <span class="viewport-url">${p.domain}</span>
        </div>
        <div class="viewport-screen">${pictureTag(p.img, p.alt, '(max-width: 900px) 92vw, 52vw', true)}</div>
      </div>
      <div class="subpage-card">
        <h2>Arquitectura y gestión</h2>
        <p>${p.panel}</p>
        <div class="stack-deliverables">${p.stack.map((st) => `<span>${st}</span>`).join('')}</div>
        <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px;">
          <a href="/servicios/${p.serviceSlug}" class="stack-link">Servicio: ${p.serviceName}</a>
          <a href="/#contacto" class="stack-link">Consultar presupuesto a medida</a>
        </div>
      </div>
    </div>
  </section>
</main>
${footerHtml(false)}
</body>
</html>`);
}

// 5. /proceso/index.html
writePage('proceso/index.html', `<!DOCTYPE html>
<html lang="es-AR">
${headHtml({
  title: 'Proceso de Trabajo en Desarrollo Web | Agustín Pollán',
  desc: 'Cómo llevamos tu tienda online, sistema de reservas o automatización con IA a producción paso a paso.',
  canonical: `${BASE}/proceso`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Proceso', item: `${BASE}/proceso` }
    ]
  }
})}
<body>
${headerHtml('es', '/en')}
<main>
  <section class="subpage-hero" aria-label="Proceso">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>/</span><span>Proceso</span></nav>
      <h1 class="hero-headline">Proceso de trabajo</h1>
      <p class="hero-subcopy">Trato directo de principio a fin con quien diseña, programa y pone en marcha tu sistema.</p>
    </div>
  </section>
  <section class="section-block">
    <div class="shell">
      <ol class="process-steps">
        <li class="process-step">
          <span class="step-index">01</span>
          <h2>Relevamiento y arquitectura</h2>
          <p>Analizamos tu operación comercial, definimos la estructura de datos y acordamos un alcance cerrado con plazos claros.</p>
        </li>
        <li class="process-step">
          <span class="step-index">02</span>
          <h2>Diseño visual y desarrollo</h2>
          <p>Construimos la interfaz a medida para móviles y escritorio junto con la base de datos, automatizaciones y tu panel privado.</p>
        </li>
        <li class="process-step">
          <span class="step-index">03</span>
          <h2>Dominio, despliegue y puesta en vivo</h2>
          <p>Publicamos sobre infraestructura global con certificado SSL, configuración de dominio propio, indexación SEO y capacitación de uso.</p>
        </li>
      </ol>
      <div style="margin-top:44px;">
        <a href="/#contacto" class="btn-primary" data-track-event="click_presupuesto">Iniciar proyecto</a>
      </div>
    </div>
  </section>
</main>
${footerHtml(false)}
</body>
</html>`);

// 6. Local Pages: /necochea/index.html & /quequen/index.html (distinct real content)
writePage('necochea/index.html', `<!DOCTYPE html>
<html lang="es-AR">
${headHtml({
  title: 'Desarrollo Web y Hotelería en Necochea | Agustín Pollán',
  desc: 'Desarrollo web en Necochea para hoteles de Villa Díaz Vélez, inmobiliarias y comercios: reservas directas y tiendas online.',
  canonical: `${BASE}/necochea`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Necochea', item: `${BASE}/necochea` }
    ]
  }
})}
<body>
${headerHtml('es', '/en')}
<main>
  <section class="subpage-hero" aria-label="Desarrollo web en Necochea">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>/</span><span>Necochea</span></nav>
      <h1 class="hero-headline">Desarrollo web para hoteles, inmobiliarias y comercios de Necochea</h1>
      <p class="hero-subcopy">Acompañamos a alojamientos de Villa Díaz Vélez, inmobiliarias de la costa y comercios locales a recibir reservas y ventas directas sin pagar comisiones a intermediarios.</p>
      <div class="hero-actions">
        <a href="/#contacto" class="btn-primary" data-track-event="click_presupuesto">Solicitar diagnóstico</a>
        <a href="/servicios/reservas-hoteles-inmobiliarias" class="btn-secondary">Ver sistema de reservas</a>
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="shell subpage-grid">
      ${PROJECTS.filter((p) => p.location.includes('Necochea')).map((p) => `
      <article class="subpage-card">
        <div class="subpage-card-media">${pictureTag(p.img, p.alt)}</div>
        <h2>${p.name}</h2>
        <p>${p.problem}</p>
        <a href="/proyectos/${p.slug}" class="stack-link">Ver caso en Necochea</a>
      </article>`).join('')}
    </div>
  </section>
</main>
${footerHtml(false)}
</body>
</html>`);

writePage('quequen/index.html', `<!DOCTYPE html>
<html lang="es-AR">
${headHtml({
  title: 'Desarrollo Web e Inmobiliarias en Quequén | Agustín Pollán',
  desc: 'Sistemas de alquiler temporal, e-commerce y automatización con IA para empresas y emprendimientos de Quequén y la costa.',
  canonical: `${BASE}/quequen`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: 'Quequén', item: `${BASE}/quequen` }
    ]
  }
})}
<body>
${headerHtml('es', '/en')}
<main>
  <section class="subpage-hero" aria-label="Desarrollo web en Quequén">
    <div class="shell">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>/</span><span>Quequén</span></nav>
      <h1 class="hero-headline">Plataformas digitales y alquileres temporales en Quequén</h1>
      <p class="hero-subcopy">Diseñamos buscadores de estadías por temporada, catálogos comerciales y asistentes automáticos 24/7 para negocios que operan en Quequén y reciben turismo de todo el país.</p>
      <div class="hero-actions">
        <a href="/#contacto" class="btn-primary" data-track-event="click_presupuesto">Consultar proyecto</a>
        <a href="/servicios/automatizacion-ia-chatbots" class="btn-secondary">Ver automatización con IA</a>
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="shell subpage-grid">
      <article class="subpage-card">
        <div class="subpage-card-media">${pictureTag('horacio-loria-propiedades-necochea', 'Portal Horacio Loria Propiedades Quequén')}</div>
        <h2>Horacio Loria Propiedades</h2>
        <p>Buscador por zonas de Quequén y Necochea, fechas de check-in/check-out y capacidad para alquileres de temporada.</p>
        <a href="/proyectos/horacio-loria-propiedades" class="stack-link">Ver proyecto completo</a>
      </article>
      <article class="subpage-card">
        <h2>Atención automática de consultas en temporada</h2>
        <p>Implementamos chatbots integrados con disponibilidad y respuestas 24/7 para responder consultas nocturnas o de fin de semana sin perder reservas.</p>
        <a href="/servicios/automatizacion-ia-chatbots" class="stack-link">Explorar automatización IA</a>
      </article>
    </div>
  </section>
</main>
${footerHtml(false)}
</body>
</html>`);

// 7. Dedicated English Page: /en/index.html with reciprocal hreflang
writePage('en/index.html', `<!DOCTYPE html>
<html lang="en">
${headHtml({
  title: 'Custom Web, E-Commerce & AI Automation | Agustín Pollán',
  desc: 'Full Stack Developer in Argentina. Real-time inventory e-commerce stores, direct booking engines, custom software, and AI chatbots.',
  canonical: `${BASE}/en`,
  lang: 'en',
  alternates: [
    { hreflang: 'es-AR', href: `${BASE}/` },
    { hreflang: 'en', href: `${BASE}/en` },
    { hreflang: 'x-default', href: `${BASE}/` }
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Agustín Pollán',
    jobTitle: 'Full Stack Developer',
    url: `${BASE}/en`,
    sameAs: ['https://github.com/Agus1676', 'https://www.linkedin.com/in/agustinpollan/']
  }
})}
<body>
<div class="scroll-progress-line" aria-hidden="true"></div>
<div class="media-cursor" id="mediaCursor" aria-hidden="true"><span>Visit live site</span></div>
${headerHtml('en', '/')}
<main>
  <section id="inicio" class="hero-section">
    <canvas id="webglHeroCanvas" class="webgl-canvas" aria-hidden="true"></canvas>
    <div class="hero-radial-fade" aria-hidden="true"></div>
    <div class="shell hero-grid">
      <div class="hero-copy">
        <h1 class="hero-headline">Custom web engineering, e-commerce, and AI automation.</h1>
        <p class="hero-subcopy">Building real-time inventory stores, zero-commission direct booking engines, and custom AI assistants for businesses operating every day.</p>
        <div class="hero-actions">
          <a href="#contacto" class="btn-primary" data-track-event="click_presupuesto">Request a quote</a>
          <a href="#trabajos" class="btn-secondary">Explore projects</a>
        </div>
      </div>
      <div class="hero-stage-wrap">
        <div class="hero-rig-3d" id="heroRig3D">
          <button type="button" class="stage-plane" data-plane="0">
            <div class="plane-bar"><span class="plane-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="plane-url">horacioloriainmobiliaria.com.ar</span><span class="plane-tag">Real Estate</span></div>
            <div class="plane-screen">${pictureTag('horacio-loria-propiedades-necochea', 'Horacio Loria Propiedades real estate portal', '(max-width: 980px) 92vw, 48vw', true)}<div class="plane-glare" aria-hidden="true"></div></div>
          </button>
          <button type="button" class="stage-plane" data-plane="1">
            <div class="plane-bar"><span class="plane-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="plane-url">nfgvoiceover.com.ar</span><span class="plane-tag">Voice &amp; Media</span></div>
            <div class="plane-screen">${pictureTag('nfg-voiceover-estudio', 'NFG Voiceover bilingual studio platform', '(max-width: 980px) 92vw, 48vw', false)}<div class="plane-glare" aria-hidden="true"></div></div>
          </button>
          <button type="button" class="stage-plane" data-plane="2">
            <div class="plane-bar"><span class="plane-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="plane-url">tresreyeshotel.com.ar</span><span class="plane-tag">Hospitality</span></div>
            <div class="plane-screen">${pictureTag('hotel-tres-reyes-necochea', 'Hotel 3 Reyes direct booking website', '(max-width: 980px) 92vw, 48vw', false)}<div class="plane-glare" aria-hidden="true"></div></div>
          </button>
        </div>
        <p class="stage-hint">Click any window to bring it forward.</p>
      </div>
    </div>
  </section>

  <section id="trabajos" class="section-block stack-section">
    <div class="shell">
      <div class="section-intro">
        <h2 class="section-heading">Featured platforms</h2>
        <p class="section-summary">End-to-end commercial systems running in production, engineered from custom frontend interfaces down to cloud databases and private admin panels.</p>
      </div>
      <div class="stack-deck">
        ${PROJECTS.slice(0, 5).map((p, i) => `
        <div class="stack-item" style="--i: ${i};">
          <article class="stack-card">
            <div class="stack-card-veil" aria-hidden="true"></div>
            <div class="stack-card-content">
              <div class="stack-info">
                <div class="stack-top-meta"><span class="stack-category">${p.sector}</span><span class="stack-domain">${p.domain}</span></div>
                <h3 class="stack-title">${p.name}</h3>
                <p class="stack-desc">${p.desc}</p>
                <div class="stack-deliverables">${p.stack.map((s) => `<span>${s}</span>`).join('')}</div>
                <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="stack-link" data-track-event="view_project">Open live platform</a>
              </div>
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="stack-visual" data-cursor-target aria-label="${p.name}">
                <div class="viewport-frame">
                  <div class="viewport-bar" aria-hidden="true"><span class="plane-dots"><i></i><i></i><i></i></span><span class="viewport-url">${p.domain}</span></div>
                  <div class="viewport-screen">${pictureTag(p.img, p.alt, '(max-width: 980px) 90vw, 52vw', false)}</div>
                </div>
              </a>
            </div>
          </article>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section id="capacidades" class="section-block section-surface cv-section">
    <div class="shell asymmetric-split">
      <div class="split-sticky-col">
        <h2 class="section-heading">Solutions built to operate and scale</h2>
        <p class="section-summary">Every business runs on its own rules. We build proprietary digital assets with zero generic templates and zero monthly sales commissions.</p>
      </div>
      <div class="capabilities-stack">
        ${SERVICES.map((s) => `<article class="capability-block"><h3>${s.name}</h3><p>${s.desc}</p></article>`).join('')}
      </div>
    </div>
  </section>

  <section id="proceso" class="section-block cv-section">
    <div class="shell">
      <div class="section-header-row">
        <h2 class="section-heading">How we work</h2>
        <p class="section-summary">Direct communication from day one with the developer designing, engineering, and shipping your platform.</p>
      </div>
      <ol class="process-steps">
        <li class="process-step"><span class="step-index">01</span><h3>Discovery &amp; architecture</h3><p>We map out your commercial workflow, define the data model, and lock in a clear scope and timeline.</p></li>
        <li class="process-step"><span class="step-index">02</span><h3>Interface design &amp; engineering</h3><p>We build a custom responsive interface alongside your cloud database, AI automations, and private dashboard.</p></li>
        <li class="process-step"><span class="step-index">03</span><h3>Domain, deployment &amp; launch</h3><p>We deploy on global infrastructure with SSL, custom domain setup, search indexing, and team onboarding.</p></li>
      </ol>
    </div>
  </section>

  <section id="contacto" class="section-block section-surface cv-section">
    <div class="shell contact-split">
      <div class="contact-copy">
        <h2 class="section-heading">Tell me about your project</h2>
        <p class="section-summary">Reach out via WhatsApp, phone, or email. I reply within 24 hours with a clear technical proposal.</p>
        <div class="direct-channels">
          <a href="https://wa.me/5492262339028" target="_blank" rel="noopener noreferrer" class="channel-row" data-track-event="click_whatsapp"><span class="channel-name">WhatsApp</span><span class="channel-value">+54 9 2262 33-9028</span></a>
          <a href="tel:+5492262339028" class="channel-row" data-track-event="click_tel"><span class="channel-name">Phone</span><span class="channel-value">+54 9 2262 33-9028</span></a>
          <a href="mailto:agustinpollanceo@gmail.com" class="channel-row"><span class="channel-name">Email</span><span class="channel-value">agustinpollanceo@gmail.com</span></a>
          <a href="https://www.linkedin.com/in/agustinpollan/" target="_blank" rel="noopener noreferrer" class="channel-row"><span class="channel-name">LinkedIn</span><span class="channel-value">linkedin.com/in/agustinpollan</span></a>
        </div>
      </div>
      <form id="contactForm" class="inquiry-form" novalidate>
        <div class="field-row">
          <div class="field-group"><label for="clientName">Name &amp; company</label><input type="text" id="clientName" name="name" required autocomplete="name" aria-describedby="clientNameError" placeholder="Alex Morgan · Company"><span id="clientNameError" class="field-error" hidden></span></div>
          <div class="field-group"><label for="clientEmail">Email address</label><input type="email" id="clientEmail" name="email" required autocomplete="email" aria-describedby="clientEmailError" placeholder="name@company.com"><span id="clientEmailError" class="field-error" hidden></span></div>
        </div>
        <div class="field-group">
          <label for="projectType">Development type</label>
          <select id="projectType" name="project_type">
            <option value="E-Commerce / Tienda Online">E-Commerce / Online Store with live stock</option>
            <option value="Hotelería / Inmobiliaria / Reservas">Hospitality or Real Estate Platform</option>
            <option value="Automatización con IA / Chatbot Inteligente">AI Automation / Smart Chatbot</option>
            <option value="Sistema / Software Comercial">Custom Web Application / Software</option>
          </select>
        </div>
        <div class="field-group"><label for="projectDetails">Project details &amp; goals</label><textarea id="projectDetails" name="message" rows="4" required aria-describedby="projectDetailsError" placeholder="Your industry and what you want to build..."></textarea><span id="projectDetailsError" class="field-error" hidden></span></div>
        <button type="submit" class="btn-primary btn-full" id="submitInquiryBtn">Send inquiry</button>
        <p id="contactFormFeedback" class="form-feedback" role="status" aria-live="polite" hidden></p>
      </form>
    </div>
  </section>
</main>
${footerHtml(true)}
</body>
</html>`);

console.log('Generated all SEO subpages (servicios, proyectos, proceso, necochea, quequen, en).');
