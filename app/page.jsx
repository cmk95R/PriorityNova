'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  Menu,
  X,
  Check,
  ChevronRight,
  Upload,
  Camera,
  Pencil,
  RotateCcw,
  FileText,
  Plus,
  Minus,
} from 'lucide-react';

// Inline SVG icons for Linkedin and Instagram (not present in current lucide-react)
const Linkedin = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const Instagram = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);


/**
 * GlobalStyles
 * Imports Manrope (300–800), Newsreader (italic optical size 400–500),
 * and IBM Plex Mono (400–500) from Google Fonts.
 * Establishes European Private Banking / Swiss Grid design tokens,
 * crisp 1px hairlines, masked hero line reveals, and pure CSS marquee.
 */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@300;400;500;600;700;800&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&display=swap');

    :root {
      --bg-paper: #FAF9F6;
      --bg-surface: #F2F0EA;
      --royal-blue: #0B47A8;
      --royal-blue-dark: #083682;
      --deep-navy: #071A38;
      --ink-primary: #0F172A;
      --ink-secondary: #334155;
      --ink-muted: #64748B;
      --amber-accent: #D97706;
      --hairline-light: rgba(15, 23, 42, 0.1);
      --hairline-dark: rgba(255, 255, 255, 0.14);
      --ease-editorial: cubic-bezier(0.16, 1, 0.3, 1);
    }

    html {
      scroll-behavior: smooth;
      background-color: var(--bg-paper);
      color: var(--ink-primary);
      font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .font-display {
      font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .font-serif-editorial {
      font-family: 'Newsreader', Georgia, serif;
      font-style: italic;
      font-weight: 400;
      font-optical-sizing: auto;
      font-variation-settings: 'opsz' 36;
    }

    .font-mono-swiss {
      font-family: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
      font-variant-numeric: tabular-nums;
    }

    /* Crisp 1px Swiss Grid Borders */
    .border-hairline {
      border-color: rgba(15, 23, 42, 0.1);
    }
    .border-hairline-dark {
      border-color: rgba(255, 255, 255, 0.14);
    }

    /* Masked Hero Line-by-Line Reveal */
    @keyframes maskLineUp {
      0% {
        transform: translateY(108%);
        opacity: 0;
      }
      100% {
        transform: translateY(0%);
        opacity: 1;
      }
    }

    @keyframes heroPhotoScale {
      0% {
        transform: scale(1.06);
        opacity: 0;
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }

    @keyframes fadeSlideUp {
      0% {
        transform: translateY(18px);
        opacity: 0;
      }
      100% {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .hero-mask-line {
      display: inline-block;
      animation: maskLineUp 0.95s var(--ease-editorial) forwards;
      opacity: 0;
    }

    .hero-delay-1 { animation-delay: 0.06s; }
    .hero-delay-2 { animation-delay: 0.17s; }

    .hero-fade {
      animation: fadeSlideUp 0.9s var(--ease-editorial) 0.3s forwards;
      opacity: 0;
    }

    .hero-photo-reveal {
      animation: heroPhotoScale 1.2s var(--ease-editorial) 0.14s forwards;
      opacity: 0;
    }

    /* Pure CSS Infinite Marquee */
    @keyframes marqueeTrack {
      0% {
        transform: translateX(0%);
      }
      100% {
        transform: translateX(-50%);
      }
    }

    .marquee-track {
      display: flex;
      width: max-content;
      animation: marqueeTrack 40s linear infinite;
    }

    .marquee-track:hover {
      animation-play-state: paused;
    }

    /* Hairline Editorial Underline */
    .editorial-underline {
      position: relative;
      display: inline-flex;
      align-items: center;
    }
    .editorial-underline::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -2px;
      width: 100%;
      height: 1px;
      background-color: currentColor;
      transform: scaleX(1);
      transform-origin: right;
      transition: transform 0.45s var(--ease-editorial);
    }
    .editorial-underline:hover::after {
      transform: scaleX(0.28);
      transform-origin: left;
    }

    /* Subtle Recruitment Active Pulse */
    @keyframes activeDotPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.3); }
    }
    .dot-active-pulse {
      animation: activeDotPulse 2.6s ease-in-out infinite;
    }

    /* Micro Arrow Shift */
    .arrow-shift {
      transition: transform 0.35s var(--ease-editorial);
    }
    .group:hover .arrow-shift {
      transform: translate(2.5px, -2.5px);
    }

    /* Founder Portrait Grayscale-to-Color Editorial Hover */
    .founder-portrait {
      filter: grayscale(85%) contrast(1.04) brightness(0.99);
      transition: filter 0.7s var(--ease-editorial), transform 0.85s var(--ease-editorial);
    }
    .group:hover .founder-portrait {
      filter: grayscale(0%) contrast(1.02) brightness(1);
      transform: scale(1.025);
    }
  `}</style>
);

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const getAssetPath = (path) => (path && path.startsWith('/') ? `${BASE_PATH}${path}` : path);

/**
 * PriorityNovaLogo
 * Official Priority Nova emblem (from IG/LinkedIn) paired with horizontal wordmark.
 */
const PriorityNovaLogo = ({ variant = 'light', showSubtitle = false }) => {
  const isDark = variant === 'dark';
  const priorityColor = isDark ? '#FAF9F6' : '#071A38';
  const novaColor = '#D97706';
  const subColor = isDark ? 'rgba(250, 249, 246, 0.52)' : '#64748B';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`shrink-0 overflow-hidden flex items-center justify-center ${
          isDark
            ? 'w-11 h-11 rounded-[3px] bg-[#FAF9F6] p-0.5'
            : 'w-11 h-11 sm:w-12 sm:h-12'
        }`}
      >
        <img
          src={getAssetPath('/images/prioritynova-logo.jpg')}
          alt="Logo oficial Priority Nova"
          className={`w-full h-full object-contain ${isDark ? '' : 'mix-blend-multiply'}`}
        />
      </div>

      <div className="flex flex-col justify-center">
        <div className="flex items-baseline gap-1.5 leading-none">
          <span
            className="font-display font-bold tracking-[0.11em] text-[15px] sm:text-[16.5px]"
            style={{ color: priorityColor }}
          >
            PRIORITY
          </span>
          <span
            className="font-display font-semibold tracking-[0.14em] text-[14.5px] sm:text-[16px]"
            style={{ color: novaColor }}
          >
            NOVA
          </span>
        </div>
        {showSubtitle && (
          <span
            className="font-mono-swiss text-[8.5px] uppercase tracking-[0.17em] mt-1 leading-none"
            style={{ color: subColor }}
          >
            ENERGÍA QUE TRANSFORMA
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * Minimal Inline WhatsApp SVG Icon
 */
const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.031 2C6.502 2 2.002 6.498 2.002 12.025c0 1.766.462 3.49 1.339 5.01L2 22l5.107-1.338a9.975 9.975 0 004.924 1.298h.004c5.527 0 10.027-4.498 10.027-10.025 0-2.679-1.043-5.197-2.938-7.092A9.96 9.96 0 0012.031 2zm5.854 14.228c-.248.698-1.443 1.334-2.001 1.418-.506.076-1.164.108-1.881-.119-.435-.138-.996-.324-1.711-.634-3.011-1.302-4.977-4.355-5.127-4.555-.15-.2-1.224-1.63-1.224-3.11 0-1.48.774-2.208 1.049-2.508.275-.3.6-.375.8-.375.2 0 .4.002.575.011.184.009.431-.07.674.515.25.601.849 2.078.924 2.228.075.15.125.325.025.525-.1.2-.15.325-.3.5-.15.175-.316.391-.45.525-.15.15-.306.313-.131.613.175.3.778 1.284 1.671 2.08 1.148 1.024 2.116 1.341 2.416 1.491.3.15.475.125.65-.075.175-.2.75-.875.95-1.175.2-.3.4-.25.675-.15.275.1 1.749.825 2.049.975.3.15.5.225.575.35.075.125.075.725-.173 1.423z" />
  </svg>
);

/**
 * ScrollReveal
 * IntersectionObserver wrapper for restrained, non-bouncy editorial vertical transitions.
 */
const ScrollReveal = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(20px)',
        transition: `opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * EditableImageSlot
 * Renders a crisp production image when editMode is off.
 * When editMode is active, enables local file upload via URL.createObjectURL
 * so the presenter can showcase real client photos live.
 */
const EditableImageSlot = ({
  src,
  alt,
  editMode,
  label,
  onUpload,
  imgClassName = '',
  containerClassName = '',
  children,
}) => {
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const objectUrl = URL.createObjectURL(file);
      onUpload(objectUrl);
    } catch {
      // Safe fallback to FileReader if needed
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onUpload(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  return (
    <div
      className={`relative overflow-hidden ${containerClassName} ${
        editMode ? 'cursor-pointer ring-1 ring-inset ring-[#D97706]' : ''
      }`}
      onClick={() => {
        if (editMode && inputRef.current) {
          inputRef.current.click();
        }
      }}
    >
      <img src={src} alt={alt} className={imgClassName} />
      {children}

      {editMode && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label={`Cargar foto real para ${label}`}
          />
          <div className="absolute inset-0 bg-[#071A38]/55 hover:bg-[#071A38]/70 transition-colors flex flex-col items-center justify-center p-4 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FAF9F6] text-[#071A38] font-mono-swiss text-[11px] font-medium uppercase tracking-[0.1em] rounded-[2px]">
              <Camera className="w-3.5 h-3.5 text-[#0B47A8]" />
              Cargar foto real
            </span>
            <span className="mt-2 font-mono-swiss text-[10px] uppercase tracking-[0.12em] text-[#FAF9F6]/90">
              {label}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

/**
 * Default High-Resolution Editorial Photography
 */
const DEFAULT_IMAGES = {
  hero: getAssetPath('/images/nova/team-coworking.jpg'),
  helena: getAssetPath('/images/nova/helena-presentation.jpg'),
  gustavo: getAssetPath('/images/founders.jpg'),
  sergio: getAssetPath('/images/nova/team-selfie.jpg'),
  team: getAssetPath('/images/team-thinkbig.jpg'),
};

/**
 * Default Real Institutional Copy (Exact LinkedIn Mission & Vision + Historical Architecture)
 */
const DEFAULT_ESSENCE_COPY = {
  architectureTitle: 'De Priority Group a Priority Nova: Arquitectura Financiera Múltiple.',
  architectureBody1:
    'La evolución hacia Priority Nova refleja el crecimiento de nuestra firma y de nuestra comunidad de más de 24 profesionales, manteniendo intacta la premisa que nos dio origen: asesorar con criterio, transparencia y cercanía real.',
  architectureBody2:
    'Trabajamos bajo un enfoque de Arquitectura Financiera Múltiple. Elegir una cobertura únicamente por precio suele dejar desprotegido el patrimonio en el momento crítico; por eso combinamos el respaldo de múltiples aseguradoras internacionales líderes para diseñar una estrategia a la medida de cada familia y empresa.',
  missionTitle: 'Cambiarle el destino a las personas',
  missionText:
    'Para ello brindamos herramientas de construcción de capital y protegemos el futuro económico de nuestros clientes y colaboradores, no solo en los aspectos referidos a la inversión sino también en la formación, la administración, la protección y la transmisión del patrimonio a la siguiente generación.',
  visionTitle: 'Ser la mejor opción para nuestros clientes y colaboradores',
  visionText:
    'Queremos ser la compañía elegida por personas, familias y empresas, por nuestra transparencia, efectividad, liderazgo y asesoramiento integral. Para eso contamos con una amplia trayectoria y una red de profesionales altamente calificados e involucrados en la planificación general de la economía de cada uno de nuestros clientes.',
};

/**
 * Strategic Partners (Official Brand Logos Infinite Marquee)
 */
const PARTNERS = [
  {
    name: 'Zurich',
    logo: getAssetPath('/images/partners/zurich.svg'),
    heightClass: 'h-7 sm:h-8',
  },
  {
    name: 'Swiss Medical / SMG Life',
    logo: getAssetPath('/images/partners/smg-life.svg'),
    heightClass: 'h-7 sm:h-8',
  },
  {
    name: 'Allianz',
    logo: getAssetPath('/images/partners/allianz.svg'),
    heightClass: 'h-6 sm:h-7',
  },
  {
    name: 'Grupo Sancor Seguros',
    logo: getAssetPath('/images/partners/sancor-seguros.svg'),
    heightClass: 'h-8 sm:h-9',
  },
  {
    name: 'Federación Patronal Seguros',
    logo: getAssetPath('/images/partners/federacion-patronal.png'),
    heightClass: 'h-8 sm:h-9',
  },
  {
    name: 'Seguros SURA',
    logo: getAssetPath('/images/partners/sura.svg'),
    heightClass: 'h-7 sm:h-8',
  },
];

/**
 * Solutions Data (Split-Screen Sticky Accordion)
 */
const SOLUTIONS = [
  {
    id: 'retiro',
    index: '01 /',
    title: 'Planes de Retiro y Construcción de Capital',    summary:
      'Ahorro inteligente en moneda dura, jubilación privada, formación y transmisión del patrimonio a la siguiente generación.',
    details: [
      'Planes de capitalización a mediano y largo plazo en dólares con el respaldo internacional de Zurich y SMG Life.',
      'Estrategias flexibles para complementar tu retiro profesional, financiar proyectos o planificar la universidad de tus hijos.',
      'Acompañamiento técnico continuo para optimizar beneficios impositivos vigentes y liquidez programada.',
    ],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    caption: '01 · AHORRO EN MONEDA DURA & TRANSMISIÓN PATRIMONIAL',
    directEmail: null,
  },
  {
    id: 'proteccion',
    index: '02 /',
    title: 'Protección Familiar y Continuidad',    summary:
      'Resguardo económico frente a imprevistos con pólizas internacionales pensadas para la tranquilidad de tu familia.',
    details: [
      'Coberturas de vida y resguardo de ingresos ante eventualidades graves, garantizando la estabilidad cotidiana del hogar.',
      'Liquidez inmediata y libre de sucesión para proteger el patrimonio construido a lo largo de los años.',
      'Revisión periódica 1 a 1 con tu planificador para ajustar sumas aseguradas conforme evoluciona tu familia.',
    ],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    caption: '02 · RESGUARDO FAMILIAR & CONTINUIDAD ECONÓMICA',
    directEmail: null,
  },
  {
    id: 'patrimoniales',
    index: '03 /',
    title: 'Seguros Patrimoniales y Empresas',    summary:
      'Hogar, automotores, caución, accidentes personales y ART bajo análisis consultivo de riesgos, nunca eligiendo solo por precio.',
    details: [
      'Auditoría técnica comparativa entre Allianz, Sancor Seguros, Federación Patronal y SURA para eliminar vacíos de cobertura.',
      'Protección integral para hogares, vehículos, consorcios, comercios, PyMEs, flotas y garantías de caución.',
      'Mesa especializada y gestión directa ante cada siniestro, acompañándote en el momento en que realmente importa.',
    ],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
    caption: '03 · ANÁLISIS CONSULTIVO DE RIESGOS & GESTIÓN DIRECTA',
    directEmail: 'patrimoniales@prioritygroup.com.ar',
  },
];

/**
 * Founding Partners Data
 */
const FOUNDERS = [
  {
    key: 'helena',
    index: '01 /',
    name: 'Helena Davonis',
    role: 'Socia Fundadora · Planificación & Educación Financiera',
    bio: 'Referente en educación financiera cercana y venta consultiva. Disertante en ciclos de finanzas personales como el CPACF, acompañando a familias y profesionales a ordenar su futuro económico.',
    linkedin: 'https://www.linkedin.com/company/prioritynova-consultora/',
  },
  {
    key: 'gustavo',
    index: '02 /',
    name: 'Gustavo Luszczuk',
    role: 'Socio Fundador · Estrategia Patrimonial & Liderazgo',
    bio: 'Especialista en estructuración de capital a largo plazo, protección familiar y formación de líderes comerciales. Co-disertante en charlas institucionales de educación financiera.',
    linkedin: 'https://www.linkedin.com/company/prioritynova-consultora/',
  },
  {
    key: 'sergio',
    index: '03 /',
    name: 'Sergio Navarro',
    role: 'Socio Fundador · Seguros Patrimoniales & Alianzas',
    bio: 'Impulsor del enfoque de Arquitectura Financiera Múltiple y de las alianzas estratégicas con compañías internacionales de primera línea para clientes individuales y corporativos.',
    linkedin: 'https://www.linkedin.com/company/prioritynova-consultora/',
  },
];

/**
 * Optional Live Instagram JSON Feed URL (e.g. from https://behold.so).
 * Leave empty to load from /data/social-feed.json (real extracted IG & LinkedIn posts).
 */
const LIVE_INSTAGRAM_FEED_URL = '';

const DEFAULT_SOCIAL_POSTS = [
  {
    id: 'ig-inversion',
    platform: 'instagram',
    handle: '@prioritynova',
    category: 'Estrategia Patrimonial',
    title: '¿Cuál es la mejor inversión?',
    caption:
      'La que tiene sentido para tu objetivo. Antes de elegir un instrumento, analizamos cuatro variables clave: liquidez, riesgo, plazo y tu meta personal.',
    image: '/images/nova/post-inversion.jpg',
    url: 'https://www.instagram.com/prioritynova/',
    dateLabel: 'Instagram · Educación Financiera',
  },
  {
    id: 'li-zurich',
    platform: 'linkedin',
    handle: 'Priority Nova Consultora',
    category: 'Alianzas Estratégicas',
    title: 'Encuentro y cierre junto a Zurich Seguros',
    caption:
      'Compartimos una jornada de reconocimiento y planificación estratégica junto a directivos de Zurich, reafirmando nuestro compromiso con el respaldo internacional para cada cliente.',
    image: '/images/nova/team-zurich.jpg',
    url: 'https://www.linkedin.com/company/prioritynova-consultora/posts/?feedView=all',
    dateLabel: 'LinkedIn · Institucional',
  },
  {
    id: 'ig-postergar',
    platform: 'instagram',
    handle: '@prioritynova',
    category: 'Planificación del Retiro',
    title: 'Postergar también es una decisión',
    caption:
      'Planificar empieza por entender qué querés construir. En el ahorro a largo plazo, el tiempo es el mayor multiplicador del interés compuesto.',
    image: '/images/nova/post-postergar.jpg',
    url: 'https://www.instagram.com/prioritynova/',
    dateLabel: 'Instagram · Educación Financiera',
  },
  {
    id: 'li-convencion',
    platform: 'linkedin',
    handle: 'Priority Nova Consultora',
    category: 'Academia de Asesores',
    title: 'Convención anual de Planificadores Financieros',
    caption:
      'Más de 40 profesionales reunidos en una jornada de capacitación técnica, intercambio de casos reales y visión de crecimiento bajo nuestra cultura Think Big.',
    image: '/images/nova/team-convention.jpg',
    url: 'https://www.linkedin.com/company/prioritynova-consultora/posts/?feedView=all',
    dateLabel: 'LinkedIn · Equipo & Cultura',
  },
  {
    id: 'ig-dinero',
    platform: 'instagram',
    handle: '@prioritynova',
    category: 'Arquitectura de Capital',
    title: 'Las funciones del dinero',
    caption:
      'No todo el dinero debe cumplir la misma función: organizá tu patrimonio en tres capas claras — respaldo, objetivos a mediano plazo y crecimiento a largo plazo.',
    image: '/images/nova/post-dinero.jpg',
    url: 'https://www.instagram.com/prioritynova/',
    dateLabel: 'Instagram · Finanzas Personales',
  },
  {
    id: 'ig-familia',
    platform: 'instagram',
    handle: '@prioritynova',
    category: 'Protección Familiar',
    title: '4 razones para proteger a tu familia',
    caption:
      'Un seguro de vida bien estructurado garantiza liquidez inmediata, continuidad económica del hogar y transmisión patrimonial libre de juicio sucesorio.',
    image: '/images/nova/post-familia.jpg',
    url: 'https://www.instagram.com/prioritynova/',
    dateLabel: 'Instagram · Protección',
  },
  {
    id: 'li-capacitacion',
    platform: 'linkedin',
    handle: 'Priority Nova Consultora',
    category: 'Formación Continua',
    title: 'Mentoría semanal en nuestra sede de Diagonal Norte',
    caption:
      'Helena Davonis y el equipo de liderazgo coordinando talleres de venta consultiva y planificación patrimonial para asesores de CABA y todo el país.',
    image: '/images/nova/helena-whiteboard.jpg',
    url: 'https://www.linkedin.com/company/prioritynova-consultora/posts/?feedView=all',
    dateLabel: 'LinkedIn · Academia',
  },
  {
    id: 'ig-fiscal',
    platform: 'instagram',
    handle: '@prioritynova',
    category: 'Beneficios Impositivos',
    title: 'Deducción en el Impuesto a las Ganancias',
    caption:
      'Los aportes destinados a planes de retiro y seguros de vida cuentan con beneficios fiscales vigentes que optimizan tu planificación anual.',
    image: '/images/nova/post-fiscal.jpg',
    url: 'https://www.instagram.com/prioritynova/',
    dateLabel: 'Instagram · Retiro & Impuestos',
  },
];

/**
 * Main Application Component — Priority Nova Editorial Home
 */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSolutionIdx, setActiveSolutionIdx] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);

  // Social Feed State (IG + LinkedIn)
  const [socialPosts, setSocialPosts] = useState(DEFAULT_SOCIAL_POSTS);
  const [socialFilter, setSocialFilter] = useState('all');
  const [activePost, setActivePost] = useState(null);

  // Live Edit Mode State (Off by default for pure production look)
  const [editMode, setEditMode] = useState(false);
  const [images, setImages] = useState(DEFAULT_IMAGES);
  const [essenceCopy, setEssenceCopy] = useState(DEFAULT_ESSENCE_COPY);

  const heroGallery = [
    {
      src: images.hero,
      alt: 'Equipo de asesores de Priority Nova trabajando en oficinas de Diagonal Norte, CABA',
      caption: 'Sede Diagonal Norte · CABA',
    },
    {
      src: getAssetPath('/images/nova/team-convention.jpg'),
      alt: 'Convención anual de planificadores financieros de Priority Nova',
      caption: 'Convención anual · Red de asesores',
    },
    {
      src: getAssetPath('/images/team-thinkbig.jpg'),
      alt: 'Equipo de Priority Nova frente al mural Think Big',
      caption: 'Cultura Think Big · Buenos Aires',
    },
  ];

  useEffect(() => {
    if (editMode) return;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % 3);
    }, 6500);
    return () => clearInterval(timer);
  }, [editMode]);

  // Load dynamic social feed from /data/social-feed.json (and optional live Behold.so IG feed)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(getAssetPath('/data/social-feed.json'));
        if (res.ok) {
          const localPosts = await res.json();
          if (!cancelled && Array.isArray(localPosts) && localPosts.length > 0) {
            setSocialPosts(localPosts);
          }
        }
      } catch {
        // Keep DEFAULT_SOCIAL_POSTS fallback
      }

      if (LIVE_INSTAGRAM_FEED_URL) {
        try {
          const liveRes = await fetch(LIVE_INSTAGRAM_FEED_URL);
          if (liveRes.ok) {
            const liveData = await liveRes.json();
            const items = Array.isArray(liveData) ? liveData : liveData.posts || [];
            const mappedIg = items.slice(0, 6).map((item, idx) => ({
              id: item.id || `live-ig-${idx}`,
              platform: 'instagram',
              handle: '@prioritynova',
              category: 'Instagram en vivo',
              title: (item.caption || 'Publicación de @prioritynova').split('\n')[0].slice(0, 68),
              caption: item.caption || '',
              image: item.mediaUrl || item.thumbnailUrl || '',
              url: item.permalink || 'https://www.instagram.com/prioritynova/',
              dateLabel: 'Instagram · Reciente',
            }));
            if (!cancelled && mappedIg.length > 0) {
              setSocialPosts((prev) => [
                ...mappedIg,
                ...prev.filter((p) => p.platform === 'linkedin'),
              ]);
            }
          }
        } catch {
          // Silent fallback to local JSON
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Close post lightbox on Escape
  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  const filteredSocialPosts =
    socialFilter === 'all'
      ? socialPosts
      : socialPosts.filter((p) => p.platform === socialFilter);

  // B2B Recruitment Form State
  const [recruitForm, setRecruitForm] = useState({
    fullName: '',
    email: '',
    linkedin: '',
    experience: 'Formación inicial en Planificación Financiera',
    cvFileName: '',
  });
  const [recruitSubmitted, setRecruitSubmitted] = useState(false);
  const [recruitError, setRecruitError] = useState('');

  // Smart Contextual Floating WhatsApp Pill State
  const [showFloatingWA, setShowFloatingWA] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Reveal floating WhatsApp pill strictly after scrolling past 400px
  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingWA(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active viewport section for contextual WhatsApp pill copy & prefilled link
  useEffect(() => {
    const ids = ['hero', 'soluciones', 'mision-vision', 'equipo', 'prensa', 'reclutamiento'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleImageUpload = (key, url) => {
    setImages((prev) => ({ ...prev, [key]: url }));
  };

  const handleResetEdits = () => {
    setImages(DEFAULT_IMAGES);
    setEssenceCopy(DEFAULT_ESSENCE_COPY);
  };

  const handleCvUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setRecruitForm((prev) => ({ ...prev, cvFileName: file.name }));
    }
  };

  const handleRecruitSubmit = (e) => {
    e.preventDefault();
    if (!recruitForm.fullName.trim() || !recruitForm.email.trim()) {
      setRecruitError('Completá tu nombre y apellido junto con tu correo electrónico.');
      return;
    }
    setRecruitError('');
    setRecruitSubmitted(true);
  };

  // Contextual WhatsApp Pill label & prefilled message
  const getWhatsAppContext = () => {
    switch (activeSection) {
      case 'reclutamiento':
        return {
          title: 'Sumate a Priority Nova',
          subLabel: 'Entrevista Academia de Asesores',
          message:
            'Hola Priority Nova, vi la sección de la Academia de Planificadores Financieros y quisiera coordinar una entrevista para conocer cómo sumarme al equipo.',
        };
      case 'soluciones':
        return {
          title: 'Consultar por planes',
          subLabel: 'Retiro, vida y patrimoniales',
          message:
            'Hola Priority Nova, estaba viendo sus soluciones de retiro, protección familiar y seguros patrimoniales y quisiera recibir asesoramiento.',
        };
      case 'prensa':
        return {
          title: 'Hablar con un asesor',
          subLabel: 'Educación financiera · CABA',
          message:
            'Hola Priority Nova, vi sus charlas de educación financiera y quisiera recibir asesoramiento personalizado.',
        };
      default:
        return {
          title: 'Hablar con un asesor',
          subLabel: 'Atención personalizada',
          message:
            'Hola Priority Nova, quisiera conversar con un asesor sobre planificación financiera.',
        };
    }
  };

  const waContext = getWhatsAppContext();
  const waFloatingUrl = `https://wa.me/5491121526450?text=${encodeURIComponent(
    waContext.message
  )}`;
  const waHeroUrl = `https://wa.me/5491121526450?text=${encodeURIComponent(
    'Hola Priority Nova, quiero hablar con un asesor sobre planificación financiera, retiro y seguros.'
  )}`;

  const activeSolution = SOLUTIONS[activeSolutionIdx];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A] selection:bg-[#0B47A8] selection:text-[#FAF9F6] overflow-x-clip">
      <GlobalStyles />

      {/* =====================================================================
          SLIM LIVE EDIT MODE TOP BAR (VISIBLE ONLY WHEN ACTIVATED)
      ===================================================================== */}
      {editMode && (
        <div className="sticky top-0 z-50 bg-[#071A38] text-[#FAF9F6] border-b border-hairline-dark px-4 sm:px-8 py-2.5">
          <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-[#D97706] shrink-0" />
              <span className="font-mono-swiss uppercase tracking-[0.1em] font-medium">
                Modo Edición Activo
              </span>
              <span className="text-[#FAF9F6]/70 hidden md:inline">
                — Hacé clic en las fotos (Hero, Socios y Equipo) para cargar imágenes desde tu PC o
                editá Misión, Visión y Arquitectura Financiera en pantalla.
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleResetEdits}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 hover:border-white/45 font-mono-swiss text-[11px] uppercase tracking-[0.08em] text-[#FAF9F6]/85 rounded-[2px] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Restaurar
              </button>
              <button
                type="button"
                onClick={() => setEditMode(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FAF9F6] hover:bg-white text-[#071A38] font-mono-swiss text-[11px] font-medium uppercase tracking-[0.08em] rounded-[2px] transition-colors cursor-pointer"
              >
                <Check className="w-3 h-3" />
                Salir de Edición
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          1. FIXED / STICKY MINIMALIST HEADER
      ===================================================================== */}
      <header
        className={`sticky z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-hairline ${
          editMode ? 'top-[44px]' : 'top-0'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-[76px] flex items-center justify-between gap-4">
          {/* Left: Modernized PRIORITY nova SVG Logo */}
          <a href="#hero" aria-label="Priority Nova — Inicio" className="focus:outline-none">
            <PriorityNovaLogo variant="light" showSubtitle />
          </a>

          {/* Center: Clean B2C Navigation */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-9">
            {[
              { label: 'Soluciones', href: '#soluciones' },
              { label: 'Misión y Visión', href: '#mision-vision' },
              { label: 'Equipo', href: '#equipo' },
              { label: 'Prensa', href: '#prensa' },
              { label: 'Redes', href: '#redes' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-display text-[13.5px] font-medium text-[#334155] hover:text-[#0F172A] transition-colors tracking-[-0.01em]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Separated Recruitment Link with Emerald Dot + Sober Royal Blue CTA */}
          <div className="hidden lg:flex items-center gap-7">
            <a
              href="#reclutamiento"
              className="inline-flex items-center gap-2 font-display text-[13px] font-medium text-[#0F172A] hover:text-[#0B47A8] transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="dot-active-pulse absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              Sumate al Equipo
            </a>

            <a
              href={waHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B47A8] hover:bg-[#083682] text-[#FAF9F6] font-display text-[13px] font-medium rounded-[2px] transition-colors"
            >
              Hablar con un Asesor
              <ArrowUpRight className="w-3.5 h-3.5 arrow-shift" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden p-2.5 text-[#0F172A] border border-hairline rounded-[2px] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Responsive Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF9F6] border-b border-hairline px-5 py-6 space-y-5">
            <nav className="flex flex-col divide-y divide-[#0F172A]/10">
              {[
                { label: 'Soluciones', href: '#soluciones' },
                { label: 'Misión y Visión', href: '#mision-vision' },
                { label: 'Equipo', href: '#equipo' },
                { label: 'Prensa', href: '#prensa' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 font-display text-base font-medium text-[#0F172A]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#reclutamiento"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 font-display text-base font-medium text-[#0B47A8] flex items-center gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                Sumate al Equipo · Academia
              </a>
            </nav>

            <div className="pt-2 flex flex-col gap-3">
              <a
                href={waHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0B47A8] text-[#FAF9F6] font-display text-sm font-medium rounded-[2px]"
              >
                Hablar con un Asesor
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* =====================================================================
            2. ARCHITECTURAL EDGE-TO-EDGE SPLIT HERO
        ===================================================================== */}
        <section
          id="hero"
          className="relative border-b border-hairline bg-[#FAF9F6]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-76px)] lg:max-h-[880px]">
            {/* Left Column: Pure Typographic Hierarchy & Generous Whitespace */}
            <div className="lg:col-span-6 flex flex-col justify-between px-5 sm:px-8 lg:pl-[max(3rem,calc((100vw-1380px)/2+3rem))] lg:pr-14 xl:pr-20 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:py-16">
              {/* Quiet Eyebrow */}
              <div className="hero-fade">
                <p className="font-display text-[13px] font-medium text-[#64748B] tracking-[-0.01em]">
                  Buenos Aires — Planificación Financiera
                </p>
              </div>

              {/* Main Statement + Copy + Action */}
              <div className="my-12 sm:my-16 lg:my-auto py-2">
                <h1 className="font-display font-medium text-[42px] sm:text-[58px] xl:text-[68px] leading-[1.03] tracking-[-0.038em] text-[#0F172A] mb-7">
                  <span className="block overflow-hidden pb-1">
                    <span className="hero-mask-line hero-delay-1">Planificá hoy</span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <span className="hero-mask-line hero-delay-2">el patrimonio</span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <span
                      className="hero-mask-line"
                      style={{ animationDelay: '0.26s' }}
                    >
                      de mañana<span className="text-[#0B47A8]">.</span>
                    </span>
                  </span>
                </h1>

                <p className="hero-fade text-[16px] sm:text-[17px] leading-[1.68] text-[#334155] max-w-[440px] mb-10">
                  Acompañamos a familias, profesionales y empresas a construir capital en moneda
                  dura, proyectar su retiro y proteger su patrimonio junto a las aseguradoras más
                  sólidas del mundo.
                </p>

                <div className="hero-fade flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a
                    href={waHeroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#071A38] hover:bg-[#0B47A8] text-[#FAF9F6] font-display text-[14px] font-medium rounded-[2px] transition-colors duration-300"
                  >
                    Hablar con un asesor
                    <ArrowUpRight className="w-4 h-4 arrow-shift" />
                  </a>

                  <a
                    href="#soluciones"
                    className="editorial-underline font-display text-[14px] font-medium text-[#0F172A] hover:text-[#0B47A8] transition-colors py-1"
                  >
                    Conocé nuestras soluciones
                  </a>
                </div>
              </div>

              {/* Quiet Grounded Institutional Footer Line */}
              <div className="hero-fade pt-8 border-t border-hairline flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[12.5px] text-[#64748B]">
                <span>Av. Roque Sáenz Peña 1119, CABA</span>
                <span>+24 asesores · Evolución de Priority Group</span>
              </div>
            </div>

            {/* Right Column: Edge-to-Edge Real Photography Showcase */}
            <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] lg:min-h-full bg-[#071A38] border-t lg:border-t-0 lg:border-l border-hairline overflow-hidden">
              {editMode ? (
                <EditableImageSlot
                  src={images.hero}
                  alt="Equipo y oficinas corporativas de Priority Nova en Ciudad Autónoma de Buenos Aires"
                  editMode={editMode}
                  label="Foto Principal · Hero"
                  onUpload={(url) => handleImageUpload('hero', url)}
                  containerClassName="w-full h-full min-h-[380px] sm:min-h-[480px]"
                  imgClassName="w-full h-full object-cover"
                />
              ) : (
                <>
                  {heroGallery.map((slide, idx) => (
                    <img
                      key={slide.caption}
                      src={slide.src}
                      alt={slide.alt}
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-1000"
                      style={{
                        opacity: heroSlide === idx ? 1 : 0,
                        transform: heroSlide === idx ? 'scale(1)' : 'scale(1.035)',
                        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                  ))}

                  {/* Subtle Editorial Bottom Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A38]/65 via-[#071A38]/10 to-transparent pointer-events-none" />

                  {/* Minimalist Magazine Caption & Slide Controls */}
                  <div className="absolute bottom-0 inset-x-0 px-6 sm:px-8 py-6 flex items-end justify-between gap-4 z-10">
                    <div className="text-[#FAF9F6]">
                      <p className="font-display text-[13px] font-medium tracking-[-0.01em] text-[#FAF9F6]/90">
                        {heroGallery[heroSlide].caption}
                      </p>
                    </div>

                    <div className="flex items-center gap-2" role="tablist" aria-label="Galería de Priority Nova">
                      {heroGallery.map((slide, idx) => (
                        <button
                          key={slide.caption}
                          type="button"
                          role="tab"
                          aria-selected={heroSlide === idx}
                          aria-label={`Ver ${slide.caption}`}
                          onClick={() => setHeroSlide(idx)}
                          className="py-2 cursor-pointer focus:outline-none"
                        >
                          <span
                            className={`block h-[2px] transition-all duration-500 ${
                              heroSlide === idx
                                ? 'w-8 bg-[#FAF9F6]'
                                : 'w-4 bg-[#FAF9F6]/35 hover:bg-[#FAF9F6]/65'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. STRATEGIC PARTNERS MARQUEE (PURE CSS INFINITE LOOP)
        ===================================================================== */}
        <section
          id="aliados"
          aria-label="Compañías aliadas"
          className="border-b border-hairline bg-[#FAF9F6] py-10 sm:py-12"
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 mb-7 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono-swiss text-[11px] uppercase tracking-[0.13em] text-[#334155]">
              COMPAÑÍAS ALIADAS · RESPALDO INTERNACIONAL
            </p>
            <p className="font-mono-swiss text-[11px] text-[#64748B]">
              Solvencia comprobada en retiro, vida y riesgos patrimoniales
            </p>
          </div>

          <div className="relative overflow-hidden">
            {/* Soft Lateral Fade Masks */}
            <div
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 z-10"
              style={{
                background: 'linear-gradient(to right, #FAF9F6 0%, rgba(250,249,246,0) 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 z-10"
              style={{
                background: 'linear-gradient(to left, #FAF9F6 0%, rgba(250,249,246,0) 100%)',
              }}
            />

            <div className="marquee-track items-center py-2">
              {[...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className="flex items-center px-8 sm:px-14 shrink-0"
                >
                  <img
                    src={partner.logo}
                    alt={`Logo ${partner.name}`}
                    title={partner.name}
                    loading="lazy"
                    className={`${partner.heightClass} w-auto max-w-[165px] object-contain mix-blend-multiply grayscale opacity-65 hover:grayscale-0 hover:opacity-100 transition-all duration-300 select-none`}
                  />
                  <span
                    aria-hidden="true"
                    className="ml-16 sm:ml-24 text-[#0F172A]/15 font-mono-swiss text-xs select-none"
                  >
                    /
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. SOLUCIONES — SPLIT-SCREEN STICKY (SWISS EDITORIAL ACCORDION)
        ===================================================================== */}
        <section id="soluciones" className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Sticky Column (5 cols) */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <ScrollReveal>
                  <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#334155] mb-4 flex items-center gap-2">
                    <span className="text-[#D97706] font-medium">01 /</span>
                    <span>SOLUCIONES INTEGRALES</span>
                  </div>

                  <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-[-0.03em] text-[#0F172A] mb-5">
                    Estrategias claras,{' '}
                    <span className="font-serif-editorial text-[#0B47A8] font-normal text-[1.05em]">
                      sin letra chica.
                    </span>
                  </h2>

                  <p className="text-sm sm:text-[15.5px] text-[#334155] leading-relaxed mb-8 max-w-md">
                    Analizamos tu etapa de vida, ingresos y horizonte patrimonial para estructurar
                    soluciones sólidas junto a las aseguradoras más confiables del mundo.
                  </p>
                </ScrollReveal>

                {/* Crossfading Editorial Photo synced to active accordion item */}
                <div className="hidden lg:block border border-hairline rounded-[2px] overflow-hidden bg-[#EAE7DF]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    {SOLUTIONS.map((sol, idx) => (
                      <img
                        key={sol.id}
                        src={sol.image}
                        alt={sol.title}
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                        style={{
                          opacity: activeSolutionIdx === idx ? 1 : 0,
                          transform: activeSolutionIdx === idx ? 'scale(1)' : 'scale(1.04)',
                          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A38]/35 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#FAF9F6]/92 backdrop-blur-sm font-mono-swiss text-[10.5px] font-medium tracking-[0.12em] text-[#0F172A] rounded-[2px]">
                      0{activeSolutionIdx + 1} / 03
                    </div>
                  </div>
                  <div className="px-4 py-3 bg-[#FAF9F6] border-t border-hairline font-mono-swiss text-[10.5px] uppercase tracking-[0.11em] text-[#334155]">
                    {activeSolution.caption}
                  </div>
                </div>
              </div>

              {/* Right Column (7 cols): 3 Expandable Editorial Blocks separated by 1px */}
              <div className="lg:col-span-7 border-t border-hairline">
                {SOLUTIONS.map((sol, idx) => {
                  const isActive = activeSolutionIdx === idx;
                  return (
                    <div
                      key={sol.id}
                      onClick={() => setActiveSolutionIdx(idx)}
                      className={`border-b border-hairline transition-colors duration-300 cursor-pointer ${
                        isActive ? 'bg-[#F2F0EA]/75' : 'bg-transparent hover:bg-[#F2F0EA]/35'
                      }`}
                    >
                      <div className="py-8 sm:py-10 px-4 sm:px-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-baseline gap-4 sm:gap-6">
                            <span
                              className={`font-mono-swiss text-sm sm:text-[15px] font-medium shrink-0 transition-colors ${
                                isActive ? 'text-[#D97706]' : 'text-[#64748B]'
                              }`}
                            >
                              {sol.index}
                            </span>
                            <div>
                              <h3 className="font-display font-semibold text-xl sm:text-2xl lg:text-[26px] tracking-[-0.03em] text-[#0F172A] leading-snug">
                                {sol.title}
                              </h3>
                              <p className="mt-3 text-sm sm:text-[15.5px] leading-relaxed text-[#334155] max-w-xl">
                                {sol.summary}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 mt-1 w-8 h-8 border rounded-[2px] flex items-center justify-center transition-colors ${
                              isActive
                                ? 'border-[#0B47A8] bg-[#0B47A8] text-[#FAF9F6]'
                                : 'border-hairline text-[#334155]'
                            }`}
                          >
                            {isActive ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </div>

                        {/* Smooth Accordion Expansion */}
                        <div
                          className="grid transition-all duration-500"
                          style={{
                            gridTemplateRows: isActive ? '1fr' : '0fr',
                            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        >
                          <div className="overflow-hidden">
                            <div className="pt-6 sm:pl-12">
                              {/* Mobile Visual Thumbnail */}
                              <div className="lg:hidden mb-5 border border-hairline rounded-[2px] overflow-hidden aspect-[16/9]">
                                <img
                                  src={sol.image}
                                  alt={sol.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              <ul className="space-y-3 border-t border-hairline pt-5 mb-7">
                                {sol.details.map((item, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-3 text-sm text-[#0F172A]/90 leading-relaxed"
                                  >
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0B47A8] shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="flex flex-wrap items-center gap-5">
                                <a
                                  href={`https://wa.me/5491121526450?text=${encodeURIComponent(
                                    `Hola Priority Nova, quisiera consultar por ${sol.title}.`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="group inline-flex items-center gap-2 px-5 py-3 bg-[#0B47A8] hover:bg-[#083682] text-[#FAF9F6] font-display text-[13px] font-medium rounded-[2px] transition-colors"
                                >
                                  Consultar por esta área
                                  <ArrowUpRight className="w-4 h-4 arrow-shift" />
                                </a>

                                {sol.directEmail && (
                                  <a
                                    href={`mailto:${sol.directEmail}`}
                                    onClick={(e) => e.stopPropagation()}
                                    className="editorial-underline font-mono-swiss text-[11.5px] text-[#334155] hover:text-[#0B47A8]"
                                  >
                                    {sol.directEmail}
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. NUESTRA ESENCIA: MISIÓN, VISIÓN Y ARQUITECTURA FINANCIERA MÚLTIPLE
        ===================================================================== */}
        <section
          id="mision-vision"
          className="bg-[#F2F0EA] border-t border-hairline py-20 sm:py-28 lg:py-32"
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Sticky Column (5 cols): Brand Evolution & Arquitectura Financiera Múltiple */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <ScrollReveal>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#334155] flex items-center gap-2">
                      <span className="text-[#D97706] font-medium">02 /</span>
                      <span>NUESTRA ESENCIA</span>
                    </div>
                    {editMode && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#D97706]/15 text-[#92400E] font-mono-swiss text-[10px] uppercase tracking-[0.1em] rounded-[2px]">
                        <Pencil className="w-3 h-3" />
                        Editable
                      </span>
                    )}
                  </div>

                  {editMode ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block font-mono-swiss text-[10px] uppercase tracking-[0.1em] text-[#64748B] mb-1">
                          Título Arquitectura Financiera Múltiple
                        </label>
                        <textarea
                          rows={2}
                          value={essenceCopy.architectureTitle}
                          onChange={(e) =>
                            setEssenceCopy({ ...essenceCopy, architectureTitle: e.target.value })
                          }
                          className="w-full p-3 bg-[#FAF9F6] border border-[#D97706]/70 rounded-[2px] font-display font-semibold text-xl tracking-[-0.03em] text-[#0F172A] focus:outline-none focus:border-[#0B47A8]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono-swiss text-[10px] uppercase tracking-[0.1em] text-[#64748B] mb-1">
                          Párrafo 1 (Transición Priority Group → Priority Nova)
                        </label>
                        <textarea
                          rows={4}
                          value={essenceCopy.architectureBody1}
                          onChange={(e) =>
                            setEssenceCopy({ ...essenceCopy, architectureBody1: e.target.value })
                          }
                          className="w-full p-3 bg-[#FAF9F6] border border-[#D97706]/70 rounded-[2px] text-sm leading-relaxed text-[#334155] focus:outline-none focus:border-[#0B47A8]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono-swiss text-[10px] uppercase tracking-[0.1em] text-[#64748B] mb-1">
                          Párrafo 2 (Filosofía consultiva)
                        </label>
                        <textarea
                          rows={4}
                          value={essenceCopy.architectureBody2}
                          onChange={(e) =>
                            setEssenceCopy({ ...essenceCopy, architectureBody2: e.target.value })
                          }
                          className="w-full p-3 bg-[#FAF9F6] border border-[#D97706]/70 rounded-[2px] text-sm leading-relaxed text-[#334155] focus:outline-none focus:border-[#0B47A8]"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[40px] leading-[1.08] tracking-[-0.03em] text-[#0F172A] mb-6">
                        {essenceCopy.architectureTitle}
                      </h2>

                      <div className="space-y-4 text-sm sm:text-[15.5px] leading-[1.75] text-[#334155]">
                        <p>{essenceCopy.architectureBody1}</p>
                        <p>{essenceCopy.architectureBody2}</p>
                      </div>
                    </>
                  )}

                  {/* Minimal Swiss Structural Note */}
                  <div className="mt-8 pt-6 border-t border-hairline flex items-center justify-between font-mono-swiss text-[11px] uppercase tracking-[0.11em] text-[#64748B]">
                    <span>PRIORITY GROUP → PRIORITY NOVA</span>
                    <span className="text-[#0B47A8]">+10 AÑOS</span>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Column (7 cols): Exact LinkedIn Misión & Visión Editorial Blocks */}
              <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-hairline lg:pl-14 pt-10 lg:pt-0 divide-y divide-[#0F172A]/10">
                {/* 01 / NUESTRA MISIÓN */}
                <ScrollReveal>
                  <article className="pb-12 sm:pb-14">
                    <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#0B47A8] font-medium mb-4 flex items-center gap-2">
                      <span className="text-[#D97706]">01 /</span>
                      <span>NUESTRA MISIÓN</span>
                    </div>

                    {editMode ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={essenceCopy.missionTitle}
                          onChange={(e) =>
                            setEssenceCopy({ ...essenceCopy, missionTitle: e.target.value })
                          }
                          className="w-full p-3 bg-[#FAF9F6] border border-[#D97706]/70 rounded-[2px] font-display font-semibold text-2xl tracking-[-0.03em] text-[#0F172A] focus:outline-none focus:border-[#0B47A8]"
                        />
                        <textarea
                          rows={5}
                          value={essenceCopy.missionText}
                          onChange={(e) =>
                            setEssenceCopy({ ...essenceCopy, missionText: e.target.value })
                          }
                          className="w-full p-3 bg-[#FAF9F6] border border-[#D97706]/70 rounded-[2px] text-[15.5px] leading-[1.75] text-[#334155] focus:outline-none focus:border-[#0B47A8]"
                        />
                      </div>
                    ) : (
                      <>
                        <h3 className="font-display font-semibold text-2xl sm:text-3xl lg:text-[34px] leading-[1.12] tracking-[-0.03em] text-[#0F172A] mb-5">
                          “{essenceCopy.missionTitle}”
                        </h3>
                        <p className="text-base sm:text-[17px] leading-[1.78] text-[#334155]">
                          {essenceCopy.missionText}
                        </p>
                      </>
                    )}
                  </article>
                </ScrollReveal>

                {/* 02 / NUESTRA VISIÓN */}
                <ScrollReveal delay={110}>
                  <article className="pt-12 sm:pt-14 pb-10">
                    <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#0B47A8] font-medium mb-4 flex items-center gap-2">
                      <span className="text-[#D97706]">02 /</span>
                      <span>NUESTRA VISIÓN</span>
                    </div>

                    {editMode ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={essenceCopy.visionTitle}
                          onChange={(e) =>
                            setEssenceCopy({ ...essenceCopy, visionTitle: e.target.value })
                          }
                          className="w-full p-3 bg-[#FAF9F6] border border-[#D97706]/70 rounded-[2px] font-display font-semibold text-2xl tracking-[-0.03em] text-[#0F172A] focus:outline-none focus:border-[#0B47A8]"
                        />
                        <textarea
                          rows={5}
                          value={essenceCopy.visionText}
                          onChange={(e) =>
                            setEssenceCopy({ ...essenceCopy, visionText: e.target.value })
                          }
                          className="w-full p-3 bg-[#FAF9F6] border border-[#D97706]/70 rounded-[2px] text-[15.5px] leading-[1.75] text-[#334155] focus:outline-none focus:border-[#0B47A8]"
                        />
                      </div>
                    ) : (
                      <>
                        <h3 className="font-display font-semibold text-2xl sm:text-3xl lg:text-[34px] leading-[1.12] tracking-[-0.03em] text-[#0F172A] mb-5">
                          “{essenceCopy.visionTitle}”
                        </h3>
                        <p className="text-base sm:text-[17px] leading-[1.78] text-[#334155]">
                          {essenceCopy.visionText}
                        </p>
                      </>
                    )}
                  </article>
                </ScrollReveal>

                {/* Tabular Key Indicators */}
                <ScrollReveal delay={160}>
                  <div className="pt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <div className="font-mono-swiss text-2xl font-medium text-[#0F172A] tracking-[-0.02em]">
                        +24
                      </div>
                      <div className="font-mono-swiss text-[10.5px] uppercase tracking-[0.11em] text-[#64748B] mt-1">
                        Asesores en red
                      </div>
                    </div>
                    <div>
                      <div className="font-mono-swiss text-2xl font-medium text-[#0F172A] tracking-[-0.02em]">
                        6+
                      </div>
                      <div className="font-mono-swiss text-[10.5px] uppercase tracking-[0.11em] text-[#64748B] mt-1">
                        Aseguradoras aliadas
                      </div>
                    </div>
                    <div>
                      <div className="font-mono-swiss text-2xl font-medium text-[#0F172A] tracking-[-0.02em]">
                        933+
                      </div>
                      <div className="font-mono-swiss text-[10.5px] uppercase tracking-[0.11em] text-[#64748B] mt-1">
                        Comunidad LinkedIn
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            6. SOCIOS FUNDADORES Y EQUIPO REAL (+24 ASESORES · CULTURA THINK BIG)
        ===================================================================== */}
        <section
          id="equipo"
          className="bg-[#FAF9F6] border-t border-hairline py-20 sm:py-28 lg:py-32"
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            {/* Section Header */}
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-hairline mb-14 items-end">
                <div className="lg:col-span-7">
                  <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#334155] mb-4 flex items-center gap-2">
                    <span className="text-[#D97706] font-medium">03 /</span>
                    <span>SOCIOS FUNDADORES &amp; EQUIPO REAL</span>
                  </div>
                  <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[44px] leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
                    Las personas detrás de{' '}
                    <span className="font-serif-editorial text-[#0B47A8] font-normal text-[1.05em]">
                      Priority Nova.
                    </span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-[15.5px] text-[#334155] leading-relaxed">
                    Sin siluetas de stock ni respuestas automatizadas. Conocé a los socios fundadores
                    y a la red de más de 24 planificadores que te acompañan en cada decisión.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* 3-Column Editorial Portrait Grid (Aspect 3:4, Grayscale-to-Color Hover) */}
            <div className="grid grid-cols-1 md:grid-cols-3 border-t md:border-t-0 md:border-l border-hairline mb-16">
              {FOUNDERS.map((founder, idx) => (
                <ScrollReveal key={founder.key} delay={idx * 90}>
                  <article className="group h-full flex flex-col justify-between md:border-r border-b border-hairline py-8 md:p-7 first:pt-2 md:first:pt-7">
                    <div>
                      <div className="border border-hairline rounded-[2px] overflow-hidden bg-[#EAE7DF] mb-6">
                        <EditableImageSlot
                          src={images[founder.key]}
                          alt={`${founder.name} — ${founder.role}`}
                          editMode={editMode}
                          label={founder.name}
                          onUpload={(url) => handleImageUpload(founder.key, url)}
                          containerClassName="aspect-[3/4]"
                          imgClassName="w-full h-full object-cover object-top founder-portrait"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#0B47A8] font-medium">
                          {founder.index} SOCIOS FUNDADORES
                        </span>
                      </div>

                      <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.03em] text-[#0F172A] mb-1">
                        {founder.name}
                      </h3>

                      <p className="font-mono-swiss text-[11px] text-[#64748B] leading-snug mb-4">
                        {founder.role}
                      </p>

                      <p className="text-sm text-[#334155] leading-relaxed mb-6">{founder.bio}</p>
                    </div>

                    <div className="pt-4 border-t border-hairline">
                      <a
                        href={founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-display text-xs font-medium text-[#334155] hover:text-[#0B47A8] transition-colors"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        Perfil en LinkedIn
                        <ArrowUpRight className="w-3.5 h-3.5 arrow-shift" />
                      </a>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            {/* Featured Executive Quote in Newsreader Italic */}
            <ScrollReveal>
              <div className="border-y border-hairline py-12 sm:py-14 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-3 font-mono-swiss text-[11px] uppercase tracking-[0.13em] text-[#64748B]">
                  DIRECCIÓN EJECUTIVA · CULTURA THINK BIG
                </div>
                <div className="lg:col-span-9">
                  <blockquote className="font-serif-editorial text-2xl sm:text-3xl lg:text-[34px] leading-[1.28] tracking-[-0.01em] text-[#0F172A] mb-4">
                    “Planificar a tiempo transforma la incertidumbre en libertad. Bajo nuestra
                    cultura THINK BIG acompañamos a cada familia a tomar decisiones patrimoniales
                    con criterio, respaldo real y mirada de largo plazo.”
                  </blockquote>
                  <cite className="not-italic font-mono-swiss text-[11px] uppercase tracking-[0.12em] text-[#0B47A8]">
                    HELENA DAVONIS, GUSTAVO LUSZCZUK &amp; SERGIO NAVARRO
                  </cite>
                </div>
              </div>
            </ScrollReveal>

            {/* Full-Width Horizontal Team & Culture THINK BIG Feature Banner */}
            <ScrollReveal>
              <div className="border border-hairline rounded-[2px] bg-[#F2F0EA] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <EditableImageSlot
                    src={images.team}
                    alt="Equipo de asesores de Priority Nova en oficinas de CABA frente al mural THINK BIG"
                    editMode={editMode}
                    label="Equipo de Asesores · Cultura THINK BIG"
                    onUpload={(url) => handleImageUpload('team', url)}
                    containerClassName="h-full min-h-[290px] sm:min-h-[380px]"
                    imgClassName="w-full h-full object-cover filter contrast-[1.02] saturate-[0.94]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A38]/35 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-[#FAF9F6]/92 backdrop-blur-sm font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#0F172A] rounded-[2px]">
                      +24 ASESORES · SEDE CABA · CULTURA THINK BIG
                    </div>
                  </EditableImageSlot>
                </div>

                <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-hairline">
                  <div>
                    <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#0B47A8] font-medium mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                      EQUIPO DE ASESORES &amp; CULTURA THINK BIG
                    </div>

                    <h3 className="font-display font-semibold text-2xl sm:text-[28px] leading-[1.14] tracking-[-0.03em] text-[#0F172A] mb-4">
                      Una red de más de 24 profesionales comprometidos con tu economía real.
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.72] mb-8">
                      En nuestras oficinas de Ciudad Autónoma de Buenos Aires combinamos formación
                      técnica rigurosa con un trato humano, business-casual y transparente. Cada
                      asesor de Priority Nova se capacita permanentemente para brindarte respuestas
                      claras y seguimiento personal.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={waHeroUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-display text-xs sm:text-[13px] font-semibold text-[#0B47A8] hover:text-[#083682]"
                    >
                      Conocé a tu próximo planificador
                      <ArrowUpRight className="w-4 h-4 arrow-shift" />
                    </a>

                    <a
                      href="#reclutamiento"
                      className="editorial-underline font-display text-xs font-medium text-[#334155] hover:text-[#0F172A]"
                    >
                      Sumate a la red
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* =====================================================================
            7. PRENSA, EDUCACIÓN FINANCIERA Y COMUNIDAD (MODERNIZACIÓN DE /NOTICIAS/)
        ===================================================================== */}
        <section
          id="prensa"
          className="bg-[#FAF9F6] border-t border-hairline py-20 sm:py-24 lg:py-28"
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
                <div>
                  <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#334155] mb-4 flex items-center gap-2">
                    <span className="text-[#D97706] font-medium">04 /</span>
                    <span>PRENSA, EDUCACIÓN FINANCIERA &amp; COMUNIDAD</span>
                  </div>
                  <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-[-0.03em] text-[#0F172A]">
                    Presencia institucional y{' '}
                    <span className="font-serif-editorial text-[#0B47A8] font-normal text-[1.05em]">
                      divulgación activa.
                    </span>
                  </h2>
                </div>

                <p className="font-mono-swiss text-[11px] uppercase tracking-[0.11em] text-[#64748B]">
                  MEDIOS · CHARLAS CPACF · ECOSISTEMA DIGITAL
                </p>
              </div>
            </ScrollReveal>

            {/* Structured 1px Hairline Editorial List */}
            <div className="divide-y divide-[#0F172A]/10">
              {/* 01 / MEDIOS · REVISTA NOTICIAS */}
              <ScrollReveal>
                <a
                  href="https://noticias.perfil.com/noticias/empresas-y-protagonistas/priority-group-asesoramiento-a-la-medida-de-cada-hogar-argentino.phtml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-6 py-10 sm:py-12 items-start hover:bg-[#F2F0EA]/60 transition-colors px-3 sm:px-5 -mx-3 sm:-mx-5"
                >
                  <div className="lg:col-span-3 flex flex-col gap-1.5">
                    <span className="inline-flex items-center gap-2 font-mono-swiss text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#0B47A8]">
                      <span className="text-[#D97706]">01 /</span>
                      MEDIOS · REVISTA NOTICIAS
                    </span>
                    <span className="font-mono-swiss text-[11px] text-[#64748B]">
                      Nota Central · Empresas y Protagonistas
                    </span>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="font-display font-semibold text-xl sm:text-2xl lg:text-[26px] leading-[1.2] tracking-[-0.03em] text-[#0F172A] group-hover:text-[#0B47A8] transition-colors mb-3">
                      Trayectoria consultiva y cultura del ahorro:{' '}
                      <span className="font-serif-editorial font-normal text-[1.05em]">
                        “Asesoramiento a la medida de cada hogar argentino”.
                      </span>
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                      Artículo central dedicado al recorrido de la firma, el valor del
                      asesoramiento consultivo frente a la incertidumbre económica y la construcción
                      de hábitos de ahorro y previsión en las familias argentinas.
                    </p>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end items-center">
                    <span className="inline-flex items-center gap-1.5 font-mono-swiss text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#0F172A] group-hover:text-[#0B47A8]">
                      Leer nota
                      <ArrowUpRight className="w-4 h-4 arrow-shift" />
                    </span>
                  </div>
                </a>
              </ScrollReveal>

              {/* 02 / EDUCACIÓN FINANCIERA · CPACF */}
              <ScrollReveal delay={90}>
                <div className="group grid grid-cols-1 lg:grid-cols-12 gap-6 py-10 sm:py-12 items-start hover:bg-[#F2F0EA]/60 transition-colors px-3 sm:px-5 -mx-3 sm:-mx-5">
                  <div className="lg:col-span-3 flex flex-col gap-1.5">
                    <span className="inline-flex items-center gap-2 font-mono-swiss text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#0F172A]">
                      <span className="text-[#D97706]">02 /</span>
                      EDUCACIÓN FINANCIERA · CPACF
                    </span>
                    <span className="font-mono-swiss text-[11px] text-[#64748B]">
                      Colegio Público de la Abogacía · CABA
                    </span>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="font-display font-semibold text-xl sm:text-2xl lg:text-[26px] leading-[1.2] tracking-[-0.03em] text-[#0F172A] mb-3">
                      Ciclo de charlas:{' '}
                      <span className="font-serif-editorial text-[#0B47A8] font-normal text-[1.05em]">
                        “Finanzas Sanas: Cómo conquistar tu economía”.
                      </span>
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                      Encuentros de educación financiera práctica dictados por{' '}
                      <strong>Helena Davonis</strong> y <strong>Gustavo Luszczuk</strong> en el
                      Colegio Público de la Abogacía de la Capital Federal, acercando herramientas
                      concretas de presupuesto, inversión y planificación del retiro profesional.
                    </p>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end items-center">
                    <a
                      href={`https://wa.me/5491121526450?text=${encodeURIComponent(
                        'Hola Priority Nova, vi sus charlas de educación financiera en el CPACF y quisiera hacer una consulta.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-swiss text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#0F172A] hover:text-[#0B47A8]"
                    >
                      Consultar
                      <ArrowUpRight className="w-4 h-4 arrow-shift" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* 03 / CANALES ACTIVOS */}
              <ScrollReveal delay={160}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-10 sm:py-12 items-start px-3 sm:px-5 -mx-3 sm:-mx-5">
                  <div className="lg:col-span-3 flex flex-col gap-1.5">
                    <span className="inline-flex items-center gap-2 font-mono-swiss text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#0F172A]">
                      <span className="text-[#D97706]">03 /</span>
                      CANALES ACTIVOS
                    </span>
                    <span className="font-mono-swiss text-[11px] text-[#64748B]">
                      Actividad semanal &amp; comunidad
                    </span>
                  </div>

                  <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <a
                      href="https://www.linkedin.com/company/prioritynova-consultora/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-6 border border-hairline bg-[#F2F0EA]/45 hover:bg-[#F2F0EA] rounded-[2px] transition-colors flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display font-semibold text-base text-[#0F172A] group-hover:text-[#0B47A8]">
                          <Linkedin className="w-4 h-4" />
                          LinkedIn Oficial
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#334155] group-hover:text-[#0B47A8] arrow-shift" />
                      </div>
                      <div>
                        <div className="font-mono-swiss text-xs text-[#0B47A8] mb-1">
                          linkedin.com/company/prioritynova-consultora
                        </div>
                        <div className="font-mono-swiss text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                          933+ seguidores · 24 profesionales vinculados
                        </div>
                      </div>
                    </a>

                    <a
                      href="https://www.instagram.com/prioritynova/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-6 border border-hairline bg-[#F2F0EA]/45 hover:bg-[#F2F0EA] rounded-[2px] transition-colors flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display font-semibold text-base text-[#0F172A] group-hover:text-[#0B47A8]">
                          <Instagram className="w-4 h-4" />
                          Instagram Oficial
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#334155] group-hover:text-[#0B47A8] arrow-shift" />
                      </div>
                      <div>
                        <div className="font-mono-swiss text-xs text-[#0B47A8] mb-1">
                          @prioritynova
                        </div>
                        <div className="font-mono-swiss text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                          Educación financiera · Equipo &amp; Cultura THINK BIG
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* =====================================================================
            7B. FEED DE REDES SOCIALES (INSTAGRAM & LINKEDIN)
        ===================================================================== */}
        <section
          id="redes"
          className="bg-[#F2F0EA] border-t border-hairline py-20 sm:py-24 lg:py-28"
        >
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            {/* Header + Minimalist Platform Filter */}
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline mb-12">
                <div>
                  <div className="font-mono-swiss text-[11px] uppercase tracking-[0.14em] text-[#334155] mb-4 flex items-center gap-2">
                    <span className="text-[#D97706] font-medium">04B /</span>
                    <span>FEED DE REDES SOCIALES</span>
                  </div>
                  <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-[-0.03em] text-[#0F172A]">
                    Últimas publicaciones en{' '}
                    <span className="font-serif-editorial text-[#0B47A8] font-normal text-[1.05em]">
                      Instagram y LinkedIn.
                    </span>
                  </h2>
                </div>

                {/* Swiss Hairline Filter Tabs */}
                <div className="inline-flex border border-hairline bg-[#FAF9F6] rounded-[2px] p-1 self-start lg:self-auto">
                  {[
                    { id: 'all', label: `Todas (${socialPosts.length})` },
                    {
                      id: 'instagram',
                      label: `Instagram (${socialPosts.filter((p) => p.platform === 'instagram').length})`,
                    },
                    {
                      id: 'linkedin',
                      label: `LinkedIn (${socialPosts.filter((p) => p.platform === 'linkedin').length})`,
                    },
                  ].map((tab) => {
                    const active = socialFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSocialFilter(tab.id)}
                        className={`px-3.5 py-2 font-mono-swiss text-[11px] uppercase tracking-[0.08em] rounded-[2px] transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#071A38] text-[#FAF9F6]'
                            : 'text-[#334155] hover:text-[#0F172A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* 4-Column Swiss Hairline Feed Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline bg-[#FAF9F6]">
              {filteredSocialPosts.map((post) => {
                const isIg = post.platform === 'instagram';
                return (
                  <article
                    key={post.id}
                    onClick={() => setActivePost(post)}
                    className="group border-r border-b border-hairline flex flex-col justify-between bg-[#FAF9F6] hover:bg-white transition-colors cursor-pointer"
                  >
                    <div>
                      {/* Post Media */}
                      <div className="relative aspect-[4/4] overflow-hidden bg-[#EAE7DF] border-b border-hairline">
                        <img
                          src={getAssetPath(post.image)}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                        />
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF9F6]/92 backdrop-blur-sm border border-hairline rounded-[2px] font-mono-swiss text-[10px] uppercase tracking-[0.1em] text-[#0F172A]">
                          {isIg ? (
                            <Instagram className="w-3 h-3 text-[#0B47A8]" />
                          ) : (
                            <Linkedin className="w-3 h-3 text-[#0B47A8]" />
                          )}
                          {isIg ? 'Instagram' : 'LinkedIn'}
                        </div>
                      </div>

                      {/* Post Body */}
                      <div className="p-5">
                        <div className="font-mono-swiss text-[10px] uppercase tracking-[0.12em] text-[#64748B] mb-2">
                          {post.category}
                        </div>
                        <h3 className="font-display font-semibold text-[16.5px] leading-[1.3] tracking-[-0.02em] text-[#0F172A] group-hover:text-[#0B47A8] transition-colors mb-2.5">
                          {post.title}
                        </h3>
                        <p className="text-[13.5px] leading-[1.6] text-[#334155] line-clamp-3">
                          {post.caption}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-5 py-3.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono-swiss text-[#64748B]">
                      <span className="truncate">{post.handle}</span>
                      <span className="inline-flex items-center gap-1 text-[#0F172A] group-hover:text-[#0B47A8] shrink-0">
                        Ver
                        <ArrowUpRight className="w-3.5 h-3.5 arrow-shift" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Follow Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs sm:text-[13px] text-[#64748B]">
                Seguí nuestras publicaciones semanales sobre planificación financiera, retiro y vida en equipo.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="https://www.instagram.com/prioritynova/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-display text-xs sm:text-[13px] font-semibold text-[#0F172A] hover:text-[#0B47A8] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  Ver todo en @prioritynova
                  <ArrowUpRight className="w-3.5 h-3.5 arrow-shift" />
                </a>
                <a
                  href="https://www.linkedin.com/company/prioritynova-consultora/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-display text-xs sm:text-[13px] font-semibold text-[#0F172A] hover:text-[#0B47A8] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  Ver feed en LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5 arrow-shift" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            8. RECLUTAMIENTO B2B — ACADEMIA DE PLANIFICADORES FINANCIEROS
               Deep Navy (#071A38) Band with 1px Bottom-Border Minimalist Inputs
        ===================================================================== */}
        <section
          id="reclutamiento"
          className="relative bg-[#071A38] text-[#FAF9F6] py-20 sm:py-28 lg:py-32 overflow-hidden"
        >
          {/* Subtle Architectural Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-10 -right-8 font-display font-extrabold text-[110px] sm:text-[190px] lg:text-[260px] leading-none tracking-[-0.05em] text-white/[0.025] whitespace-nowrap"
          >
            THINK BIG
          </div>

          <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left 6 Columns: Value Proposition */}
              <div className="lg:col-span-6">
                <ScrollReveal>
                  <div className="flex flex-wrap items-center gap-3 font-mono-swiss text-[11px] uppercase tracking-[0.13em] text-[#FAF9F6]/75 mb-6">
                    <span className="text-[#D97706] font-medium">05 /</span>
                    <span>ACADEMIA DE PLANIFICADORES FINANCIEROS</span>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] text-[#10B981]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] dot-active-pulse" />
                      BÚSQUEDA ACTIVA
                    </span>
                  </div>

                  <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[46px] leading-[1.06] tracking-[-0.03em] text-[#FAF9F6] mb-6">
                    Desarrollate como Planificador Financiero en{' '}
                    <span className="font-serif-editorial text-[#93C5FD] font-normal text-[1.05em]">
                      Priority Nova.
                    </span>
                  </h2>

                  <p className="text-sm sm:text-[16px] text-[#FAF9F6]/78 leading-[1.72] max-w-lg mb-10">
                    Unite a una red profesional que forma asesores independientes con sólidos
                    estándares técnicos y éticos. Potenciamos tu vocación comercial con mentoría
                    directa de los socios y respaldo institucional real.
                  </p>

                  {/* 3 Hairline-Separated Career Pillars */}
                  <div className="border-t border-hairline-dark divide-y divide-white/14">
                    {[
                      {
                        idx: '01 /',
                        title: 'Capacitación continua desde el primer día',
                        desc: 'Programa estructurado en educación financiera, planificación patrimonial y metodología de venta consultiva.',
                      },
                      {
                        idx: '02 /',
                        title: 'Carrera independiente con respaldo institucional',
                        desc: 'Construí tu propia cartera con autonomía horaria, oficinas en CABA y convenios directos con aseguradoras líderes.',
                      },
                      {
                        idx: '03 /',
                        title: 'Acompañamiento directo de los socios',
                        desc: 'Mentoría cercana junto a Helena Davonis, Gustavo Luszczuk y Sergio Navarro dentro de una comunidad de más de 24 asesores.',
                      },
                    ].map((pillar) => (
                      <div key={pillar.idx} className="py-5 flex items-start gap-4">
                        <span className="font-mono-swiss text-xs text-[#D97706] mt-1 shrink-0">
                          {pillar.idx}
                        </span>
                        <div>
                          <h3 className="font-display font-medium text-base text-[#FAF9F6] mb-1">
                            {pillar.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#FAF9F6]/68 leading-relaxed">
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              </div>

              {/* Right 6 Columns: Minimalist 1px Bottom-Border Application Form */}
              <div className="lg:col-span-6">
                <ScrollReveal delay={120}>
                  <div className="border border-hairline-dark bg-white/[0.025] p-6 sm:p-10 rounded-[2px]">
                    {recruitSubmitted ? (
                      <div className="py-8">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] mb-6">
                          <Check className="w-5 h-5" />
                        </div>

                        <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[#FAF9F6] mb-3">
                          Postulación recibida en{' '}
                          <span className="font-serif-editorial text-[#93C5FD] font-normal">
                            Priority Nova.
                          </span>
                        </h3>

                        <p className="text-sm sm:text-[15.5px] text-[#FAF9F6]/75 leading-relaxed mb-6">
                          Gracias, <strong>{recruitForm.fullName}</strong>. Recibimos tus datos
                          {recruitForm.cvFileName
                            ? ` y tu CV (${recruitForm.cvFileName})`
                            : ''}
                          . Nuestro equipo de Academia y Desarrollo te escribirá a{' '}
                          <span className="underline underline-offset-4">{recruitForm.email}</span>{' '}
                          para coordinar una entrevista inicial.
                        </p>

                        <button
                          type="button"
                          onClick={() => {
                            setRecruitSubmitted(false);
                            setRecruitForm({
                              fullName: '',
                              email: '',
                              linkedin: '',
                              experience: 'Formación inicial en Planificación Financiera',
                              cvFileName: '',
                            });
                          }}
                          className="font-mono-swiss text-[11px] uppercase tracking-[0.12em] text-[#FAF9F6]/80 hover:text-white underline underline-offset-4 cursor-pointer"
                        >
                          Enviar otra postulación
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleRecruitSubmit} noValidate>
                        <div className="pb-6 mb-8 border-b border-hairline-dark flex items-center justify-between gap-2">
                          <div>
                            <h3 className="font-display font-semibold text-xl tracking-[-0.02em] text-[#FAF9F6]">
                              Postulate a la Academia
                            </h3>
                            <p className="text-xs text-[#FAF9F6]/60 mt-1">
                              Dejanos tu perfil de LinkedIn o adjuntá tu CV actualizado.
                            </p>
                          </div>
                          <span className="font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#FAF9F6]/50">
                            CABA · HÍBRIDO
                          </span>
                        </div>

                        <div className="space-y-6">
                          {/* Minimalist 1px Bottom-Border Input */}
                          <div>
                            <label className="block font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#FAF9F6]/70 mb-1.5">
                              Nombre y Apellido *
                            </label>
                            <input
                              type="text"
                              required
                              value={recruitForm.fullName}
                              onChange={(e) =>
                                setRecruitForm({ ...recruitForm, fullName: e.target.value })
                              }
                              placeholder="Tu nombre completo"
                              className="w-full py-3 bg-transparent border-0 border-b border-white/25 text-sm text-[#FAF9F6] placeholder:text-white/30 focus:outline-none focus:border-[#93C5FD] transition-colors"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                              <label className="block font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#FAF9F6]/70 mb-1.5">
                                Email *
                              </label>
                              <input
                                type="email"
                                required
                                value={recruitForm.email}
                                onChange={(e) =>
                                  setRecruitForm({ ...recruitForm, email: e.target.value })
                                }
                                placeholder="nombre@correo.com"
                                className="w-full py-3 bg-transparent border-0 border-b border-white/25 text-sm text-[#FAF9F6] placeholder:text-white/30 focus:outline-none focus:border-[#93C5FD] transition-colors"
                              />
                            </div>

                            <div>
                              <label className="block font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#FAF9F6]/70 mb-1.5">
                                Perfil de LinkedIn
                              </label>
                              <input
                                type="url"
                                value={recruitForm.linkedin}
                                onChange={(e) =>
                                  setRecruitForm({ ...recruitForm, linkedin: e.target.value })
                                }
                                placeholder="linkedin.com/in/tu-perfil"
                                className="w-full py-3 bg-transparent border-0 border-b border-white/25 text-sm text-[#FAF9F6] placeholder:text-white/30 focus:outline-none focus:border-[#93C5FD] transition-colors"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#FAF9F6]/70 mb-1.5">
                              Experiencia / Área de interés
                            </label>
                            <select
                              value={recruitForm.experience}
                              onChange={(e) =>
                                setRecruitForm({ ...recruitForm, experience: e.target.value })
                              }
                              className="w-full py-3 bg-[#071A38] border-0 border-b border-white/25 text-sm text-[#FAF9F6] focus:outline-none focus:border-[#93C5FD] transition-colors cursor-pointer"
                            >
                              <option value="Formación inicial en Planificación Financiera">
                                Formación inicial en Planificación Financiera
                              </option>
                              <option value="Experiencia comercial en Retiro, Vida o Finanzas">
                                Experiencia comercial en Retiro, Vida o Finanzas
                              </option>
                              <option value="Productor Asesor de Seguros (PAS) Matriculado">
                                Productor Asesor de Seguros (PAS) Matriculado
                              </option>
                              <option value="Desarrollo y liderazgo de equipos comerciales">
                                Desarrollo y liderazgo de equipos comerciales
                              </option>
                            </select>
                          </div>

                          {/* Real CV Upload Input (.pdf, .doc, .docx) */}
                          <div>
                            <label className="block font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#FAF9F6]/70 mb-2">
                              Adjuntar CV (.pdf, .doc, .docx)
                            </label>
                            <label className="flex items-center justify-between gap-3 w-full py-3.5 px-4 border border-dashed border-white/25 hover:border-[#93C5FD] bg-white/[0.02] rounded-[2px] cursor-pointer transition-colors">
                              <span className="inline-flex items-center gap-2.5 text-sm text-[#FAF9F6]/85 truncate">
                                {recruitForm.cvFileName ? (
                                  <>
                                    <FileText className="w-4 h-4 text-[#93C5FD] shrink-0" />
                                    <span className="truncate">{recruitForm.cvFileName}</span>
                                  </>
                                ) : (
                                  <>
                                    <Upload className="w-4 h-4 text-[#FAF9F6]/55 shrink-0" />
                                    <span className="text-[#FAF9F6]/65">
                                      Seleccionar archivo desde tu dispositivo
                                    </span>
                                  </>
                                )}
                              </span>
                              <span className="font-mono-swiss text-[10.5px] uppercase tracking-[0.1em] text-[#93C5FD] shrink-0">
                                {recruitForm.cvFileName ? 'Cambiar' : 'Adjuntar'}
                              </span>
                              <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleCvUpload}
                                className="hidden"
                              />
                            </label>
                          </div>

                          {recruitError && (
                            <p className="text-xs text-[#FCD34D] font-medium">{recruitError}</p>
                          )}

                          <button
                            type="submit"
                            className="group w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#FAF9F6] hover:bg-white text-[#071A38] font-display text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
                          >
                            Enviar postulación
                            <ArrowUpRight className="w-4 h-4 arrow-shift" />
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          9. CORPORATE FOOTER & DISCREET MODO EDICIÓN TOGGLE
      ===================================================================== */}
      <footer className="bg-[#071A38] text-[#FAF9F6] border-t border-hairline-dark">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10 sm:pt-20 sm:pb-12">
          {/* Top Swiss Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-hairline-dark">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <PriorityNovaLogo variant="dark" showSubtitle />
                <p className="font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#FAF9F6]/45 mt-3">
                  Priority Nova · Evolución de Priority Group
                </p>
              </div>

              <p className="text-sm text-[#FAF9F6]/68 leading-relaxed max-w-sm">
                Consultora en Planificación Financiera en Buenos Aires. Estrategias de retiro,
                construcción de capital, protección familiar, seguros patrimoniales y Academia de
                Asesores.
              </p>

              <div className="space-y-1.5 text-xs text-[#FAF9F6]/70">
                <div>Av. Roque Sáenz Peña 1119, Ciudad Autónoma de Buenos Aires, Argentina</div>
                <div className="font-mono-swiss text-[10.5px] text-[#FAF9F6]/45">
                  34°36&apos;14&quot;S · 58°22&apos;54&quot;W · LUN A VIE 09:00–18:30
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-mono-swiss text-[10.5px] uppercase tracking-[0.14em] text-[#FAF9F6]/45 mb-4">
                NAVEGACIÓN
              </h4>
              <ul className="space-y-2.5 text-sm text-[#FAF9F6]/80">
                <li>
                  <a href="#soluciones" className="hover:text-white transition-colors">
                    Soluciones
                  </a>
                </li>
                <li>
                  <a href="#mision-vision" className="hover:text-white transition-colors">
                    Misión y Visión
                  </a>
                </li>
                <li>
                  <a href="#equipo" className="hover:text-white transition-colors">
                    Equipo
                  </a>
                </li>
                <li>
                  <a href="#prensa" className="hover:text-white transition-colors">
                    Prensa
                  </a>
                </li>
                <li>
                  <a href="#reclutamiento" className="hover:text-white transition-colors">
                    Sumate al Equipo
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-mono-swiss text-[10.5px] uppercase tracking-[0.14em] text-[#FAF9F6]/45 mb-4">
                CORREOS INSTITUCIONALES
              </h4>
              <ul className="space-y-2.5 font-mono-swiss text-xs text-[#FAF9F6]/80">
                <li>
                  <a
                    href="mailto:contacto@prioritygroup.com.ar"
                    className="hover:text-white transition-colors break-all"
                  >
                    contacto@prioritygroup.com.ar
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:patrimoniales@prioritygroup.com.ar"
                    className="hover:text-white transition-colors break-all"
                  >
                    patrimoniales@prioritygroup.com.ar
                  </a>
                </li>
                <li className="pt-2">
                  <a
                    href={waHeroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#93C5FD] hover:text-white transition-colors"
                  >
                    Hablar con un asesor
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-mono-swiss text-[10.5px] uppercase tracking-[0.14em] text-[#FAF9F6]/45 mb-4">
                REDES OFICIALES
              </h4>
              <ul className="space-y-2.5 text-sm text-[#FAF9F6]/80">
                <li>
                  <a
                    href="https://www.linkedin.com/company/prioritynova-consultora/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/prioritynova/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    @prioritynova
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Regulatory Strip + Discreet Edit Mode Toggle */}
          <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="space-y-1 font-mono-swiss text-[11px] text-[#FAF9F6]/45">
              <div>
                © {new Date().getFullYear()} Priority Nova · Evolución de Priority Group. Todos los
                derechos reservados.
              </div>
              <div className="text-[10.5px]">
                Productores Asesores de Seguros · Superintendencia de Seguros de la Nación (SSN ·
                República Argentina)
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setEditMode((prev) => !prev);
                if (!editMode) {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] border font-mono-swiss text-[11px] tracking-[0.02em] transition-colors cursor-pointer ${
                editMode
                  ? 'border-[#D97706] bg-[#D97706]/15 text-[#FAF9F6]'
                  : 'border-white/15 hover:border-white/35 text-[#FAF9F6]/55 hover:text-[#FAF9F6]/90'
              }`}
            >
              <Pencil className="w-3 h-3" />
              {editMode
                ? 'Salir de Modo Edición'
                : 'Modo Edición (Cargar fotos reales y textos)'}
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          10. SMART CONTEXTUAL FLOATING WHATSAPP PILL (APPEARS AFTER scrollY > 400)
      ===================================================================== */}
      <div
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 transition-all duration-500"
        style={{
          opacity: showFloatingWA ? 1 : 0,
          transform: showFloatingWA ? 'translateY(0px)' : 'translateY(16px)',
          pointerEvents: showFloatingWA ? 'auto' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <a
          href={waFloatingUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hablar con un asesor por WhatsApp"
          className="group flex items-center gap-3 pl-3 pr-4 py-2.5 bg-[#071A38] hover:bg-[#0B47A8] text-[#FAF9F6] border border-white/15 rounded-full transition-colors"
        >
          <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-[#10B981]">
            <WhatsAppIcon className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#10B981]" />
          </span>
          <div className="text-left leading-tight pr-1">
            <div className="font-display text-xs font-semibold tracking-[-0.01em]">
              {waContext.title}
            </div>
            <div className="font-mono-swiss text-[10px] text-[#FAF9F6]/65">
              {waContext.subLabel}
            </div>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#FAF9F6]/65 group-hover:text-white arrow-shift" />
        </a>
      </div>

      {/* =====================================================================
          SOCIAL POST LIGHTBOX MODAL
      ===================================================================== */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
        >
          <div
            className="absolute inset-0 bg-[#071A38]/80 backdrop-blur-sm"
            onClick={() => setActivePost(null)}
          />
          <div className="relative w-full max-w-3xl bg-[#FAF9F6] border border-hairline rounded-[2px] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-7 bg-[#071A38] flex items-center justify-center">
              <img
                src={getAssetPath(activePost.image)}
                alt={activePost.title}
                className="w-full h-full max-h-[70vh] object-contain md:object-cover"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-hairline">
                  <span className="inline-flex items-center gap-1.5 font-mono-swiss text-[10.5px] uppercase tracking-[0.12em] text-[#0B47A8]">
                    {activePost.platform === 'instagram' ? (
                      <Instagram className="w-3.5 h-3.5" />
                    ) : (
                      <Linkedin className="w-3.5 h-3.5" />
                    )}
                    {activePost.handle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    aria-label="Cerrar publicación"
                    className="p-1 text-[#334155] hover:text-[#0F172A] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="font-mono-swiss text-[10px] uppercase tracking-[0.12em] text-[#64748B] mb-2">
                  {activePost.category}
                </div>
                <h3 className="font-display font-semibold text-xl tracking-[-0.02em] text-[#0F172A] mb-3">
                  {activePost.title}
                </h3>
                <p className="text-sm leading-[1.68] text-[#334155]">
                  {activePost.caption}
                </p>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-col gap-3">
                <a
                  href={activePost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#071A38] hover:bg-[#0B47A8] text-[#FAF9F6] font-display text-xs sm:text-[13px] font-medium rounded-[2px] transition-colors"
                >
                  Abrir en {activePost.platform === 'instagram' ? 'Instagram' : 'LinkedIn'}
                  <ArrowUpRight className="w-4 h-4 arrow-shift" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}