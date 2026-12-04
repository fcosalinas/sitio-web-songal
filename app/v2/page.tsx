import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Outfit, Syne } from "next/font/google";
import { CONTACT_EMAIL, buildWaLink } from "../components/contact-info";
import CasesCarousel from "./CasesCarousel";
import styles from "./v2.module.css";

// Prototipo de rediseño (opción J — Cine). No reemplaza al home y no se indexa.
// La tipografía se aparta de los tokens de marca solo dentro de esta ruta.
const syne = Syne({
  variable: "--font-v2-display",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-v2-body",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "Surmetric — Prototipo v2",
  robots: { index: false, follow: false },
};

const HEADLINE = ["Hacemos", "que", "la", "tecnología", "trabaje", "para"];

const MARQUEE = [
  "Datos",
  "Automatización",
  "IA",
  "Software a medida",
  "Integración",
  "Servicios",
  "Industria",
  "Agro",
  "Logística",
  "Comercio",
];

const SERVICES = [
  {
    num: "01",
    title: "Ordenamos tu información",
    desc: "Transformamos planillas desordenadas, sistemas desconectados y reportes confusos en una vista clara de tu negocio.",
    tags: "Reportes · Dashboards · Datos",
  },
  {
    num: "02",
    title: "Modernizamos tu operación",
    desc: "Diseñamos y acompañamos la creación de software a la medida que tu equipo sí va a usar. Sin proyectos eternos ni sorpresas de costo.",
    tags: "Software · Plataformas",
  },
  {
    num: "03",
    title: "Automatizamos con IA",
    desc: "Eliminamos el trabajo repetitivo que consume horas a tu equipo cada semana. Tu gente se enfoca en lo que realmente genera valor.",
    tags: "IA · Automatización",
  },
  {
    num: "04",
    title: "IA para tu equipo",
    desc: "Cursos prácticos para que gerentes y administrativos usen IA en su trabajo diario. Tres niveles, con casos reales de tu empresa.",
    tags: "Capacitación · Equipos",
  },
];

const REEL = [
  { src: "/portfolio/surdat.png", alt: "Surdat en uso", cls: styles.frame1 },
  { src: "/portfolio/akili.png", alt: "Akili en uso", cls: styles.frame2 },
  {
    src: "/portfolio/plataforma-ganadera.png",
    alt: "Plataforma Ganadera en uso",
    cls: styles.frame3,
  },
];

export default function PrototipoV2() {
  const waLink = buildWaLink();

  return (
    <div
      className={`${styles.root} ${syne.variable} ${outfit.variable} min-h-screen overflow-clip bg-brand-dark text-white text-lg leading-[29px] font-light`}
    >
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-clip lg:min-h-[900px] pb-24">
        <div
          aria-hidden
          className={`${styles.blob} ${styles.blobA} -left-[120px] -top-[160px] h-[620px] w-[620px] bg-brand-teal opacity-55`}
        />
        <div
          aria-hidden
          className={`${styles.blob} ${styles.blobB} -right-[80px] top-[180px] h-[520px] w-[520px] bg-[#17323A]`}
        />
        <div
          aria-hidden
          className={`${styles.blob} ${styles.blobC} right-[280px] -bottom-[200px] h-[460px] w-[460px] bg-[#00B2AC] opacity-30`}
        />
        <div aria-hidden className={styles.floorWrap}>
          <div className={styles.floor} />
        </div>

        <header className="relative flex items-center justify-between gap-6 px-6 py-7 lg:px-14">
          <Link href="/" aria-label="Surmetric, ir al sitio actual">
            <Image
              src="/logo-lockup-white.png"
              alt="Surmetric"
              width={200}
              height={40}
              style={{ height: 40, width: "auto" }}
              priority
            />
          </Link>
          <nav className="flex items-center gap-5 text-base sm:gap-8">
            <a href="#casos" className="hidden text-brand-gray-100 hover:text-white sm:inline">
              Casos
            </a>
            <a href="#servicios" className="hidden text-brand-gray-100 hover:text-white sm:inline">
              Servicios
            </a>
            <a href="#contacto" className="whitespace-nowrap font-semibold text-[#00B2AC] hover:text-white">
              Conversemos →
            </a>
          </nav>
        </header>

        <div className="relative flex flex-wrap items-center gap-x-10 gap-y-14 px-6 pt-12 lg:px-14 lg:pt-18">
          <div className={`${styles.headline} min-w-0 flex-[999_1_560px]`}>
            <h1
              className={`${styles.display} font-extrabold text-[clamp(44px,5.4vw,82px)] leading-[0.98] tracking-[-0.04em]`}
            >
              {HEADLINE.map((w, i) => (
                <span key={w + i}>
                  <span className={styles.word} style={{ animationDelay: `${0.05 + i * 0.1}s` }}>
                    {w}
                  </span>{" "}
                </span>
              ))}
              <span className={`${styles.word} text-[#00B2AC]`} style={{ animationDelay: "0.65s" }}>
                ti.
              </span>
            </h1>
            <p
              className={`${styles.display} ${styles.late} mt-5 font-medium text-[clamp(24px,2.6vw,40px)] leading-[1.1] text-brand-gray-300`}
            >
              No al revés.
            </p>
            <p className={`${styles.late} mt-7 max-w-[560px] text-brand-gray-100`}>
              Te acompañamos a ordenar, modernizar y hacer crecer tu empresa con herramientas
              digitales que realmente aportan. Sin complicaciones, sin humo, sin tecnicismos.
            </p>
            <div className={`${styles.late} mt-9 flex flex-wrap gap-4`}>
              <a
                href="#contacto"
                className="rounded-full bg-[#00B2AC] px-7 py-4 font-semibold text-brand-dark transition-colors hover:bg-white"
              >
                Conversemos →
              </a>
              <a
                href="#casos"
                className="rounded-full border border-brand-gray-500 px-7 py-[15px] text-white transition-colors hover:border-white"
              >
                Ver casos reales
              </a>
            </div>
          </div>

          <div className={`${styles.screenWrap} w-full max-w-[600px] flex-[1_1_420px]`}>
            <div className={styles.screen}>
              {REEL.map((f, i) => (
                <Image
                  key={f.src}
                  src={f.src}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  priority={i === 0}
                  className={`${styles.frame} ${f.cls}`}
                />
              ))}
              <div
                aria-hidden
                className="absolute left-4 top-3.5 flex items-center gap-2 rounded-full bg-brand-dark/80 px-3 py-1 text-[13px] font-semibold leading-5 tracking-[0.1em]"
              >
                <span className={`${styles.recDot} h-2 w-2 rounded-full bg-[#00B2AC]`} />
                REEL
              </div>
            </div>
            <p className="mt-5 text-center text-sm leading-[22px] text-brand-gray-500">
              Maqueta animada con capturas. Aquí va el video real de marca.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Cinta ---------- */}
      <div
        aria-hidden
        className="overflow-clip whitespace-nowrap border-y border-brand-dark-soft py-[18px]"
      >
        <div
          className={`${styles.marquee} ${styles.display} text-[26px] font-bold uppercase leading-8 tracking-[0.02em] text-[#5D6978]`}
        >
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i}>
              {t} <span className="text-[#00B2AC]">✦</span>{" "}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Casos ---------- */}
      <section id="casos" className="py-20 lg:pt-28 lg:pb-24">
        <CasesCarousel />
      </section>

      {/* ---------- Servicios ---------- */}
      <section id="servicios" className="bg-[#17323A] px-6 py-20 lg:px-14 lg:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-3">
          <h2
            className={`${styles.display} font-extrabold text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-[-0.03em]`}
          >
            Lo que hacemos
          </h2>
          <p className="text-[15px] text-brand-gray-300">Pasa el cursor o toca cada tarjeta para girarla.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <article key={s.num} className={styles.flip} tabIndex={0}>
              <div className={styles.flipIn}>
                <div className={`${styles.face} bg-brand-dark`}>
                  <span
                    aria-hidden
                    className={`${styles.display} ${styles.outline} text-[96px] font-extrabold leading-none`}
                  >
                    {s.num}
                  </span>
                  <h3 className={`${styles.display} text-[26px] font-bold leading-[30px]`}>
                    {s.title}
                  </h3>
                </div>
                <div className={`${styles.face} ${styles.back}`}>
                  <p className="text-[17px] font-normal leading-[26px]">{s.desc}</p>
                  <span className="text-sm font-semibold uppercase tracking-[0.1em]">{s.tags}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Contacto ---------- */}
      <section id="contacto" className="px-6 pb-24 pt-24 text-center lg:px-14 lg:pt-30">
        <h2
          className={`${styles.display} ${styles.shine} font-extrabold text-[clamp(52px,11vw,168px)] leading-[0.95] tracking-[-0.05em]`}
        >
          Conversemos.
        </h2>
        <p className="mx-auto mt-7 max-w-[560px] text-brand-gray-300">
          Cuéntanos qué te quita tiempo hoy y vemos juntos por dónde partir.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#00B2AC] px-[30px] py-[18px] font-semibold text-brand-dark transition-colors hover:bg-white"
          >
            Escribir por WhatsApp →
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded-full border border-brand-gray-500 px-[30px] py-[17px] text-white transition-colors hover:border-white"
          >
            Enviar un correo
          </a>
        </div>
        <p className="mt-18 text-sm text-brand-gray-500">
          Surmetric SpA — Ingeniería en Estrategia Tecnológica ·{" "}
          <Link href="/privacidad" className="text-brand-gray-300 underline hover:text-white">
            Privacidad
          </Link>
        </p>
      </section>
    </div>
  );
}
