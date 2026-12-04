"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "./v2.module.css";

type Case = { title: string; tag: string; desc: string; src: string };

// Mismo contenido que app/components/Portfolio.tsx.
const CASES: Case[] = [
  {
    title: "Surdat",
    tag: "BI ejecutivo",
    desc: "Indicadores y dashboards modulares para la gerencia.",
    src: "/portfolio/surdat.png",
  },
  {
    title: "ProjectHub",
    tag: "Marketplace B2B",
    desc: "Plataforma multi-rol para conectar proveedores y clientes.",
    src: "/portfolio/projecthub.png",
  },
  {
    title: "Akili",
    tag: "Geointeligencia satelital",
    desc: "Identificación satelital de árboles con riesgo eléctrico para distribuidoras.",
    src: "/portfolio/akili.png",
  },
  {
    title: "YoLoTengo",
    tag: "Producto propio · Marketplace con IA",
    desc: "Servicio de Surmetric que conecta a emprendedores con proveedores de su región, solos o en paquetes.",
    src: "/portfolio/yolotengo.png",
  },
  {
    title: "Plataforma Ganadera",
    tag: "Producción lechera",
    desc: "Métricas de producción y costos del plantel lechero en tiempo real.",
    src: "/portfolio/plataforma-ganadera.png",
  },
  {
    title: "Monitoreo Climático",
    tag: "Alertas agrícolas",
    desc: "Alertas y recomendaciones para la ventana óptima de operación.",
    src: "/portfolio/monitoreo-climatico.png",
  },
];

const N = CASES.length;
const STEP = 360 / N;
const AUTOPLAY_MS = 5000;

export default function CasesCarousel() {
  // `rot` crece o decrece sin límite para que el anillo siempre gire por el
  // camino corto; el caso activo es rot módulo N.
  const [rot, setRot] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setRot((r) => r + 1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const cur = ((rot % N) + N) % N;
  const active = CASES[cur];

  const move = (delta: number) => {
    setPaused(true);
    setRot((r) => r + delta);
  };

  const ctl =
    "w-14 h-14 rounded-full border border-[#5D6978] text-white transition-colors hover:bg-[#00B2AC] hover:border-[#00B2AC] hover:text-brand-dark";

  return (
    <div>
      <div className="px-6 lg:px-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#00B2AC]">
            Casos reales
          </p>
          <h2
            className={`${styles.display} mt-4 max-w-[820px] font-extrabold text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-[-0.03em]`}
          >
            Esto es lo que pasa cuando la tecnología trabaja para ti.
          </h2>
        </div>
        <div className="flex gap-3">
          <button type="button" aria-label="Caso anterior" onClick={() => move(-1)} className={`${ctl} text-xl`}>
            ←
          </button>
          <button
            type="button"
            aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
            onClick={() => setPaused((p) => !p)}
            className={`${ctl} text-base`}
          >
            {paused ? "▶" : "❚❚"}
          </button>
          <button type="button" aria-label="Caso siguiente" onClick={() => move(1)} className={`${ctl} text-xl`}>
            →
          </button>
        </div>
      </div>

      <div className={`${styles.stage} mt-14 lg:mt-18`}>
        <div
          className={styles.ring}
          style={{ transform: `translateZ(calc(var(--r) * -1)) rotateY(${-rot * STEP}deg)` }}
        >
          {CASES.map((c, i) => {
            const on = i === cur;
            // Distancia con signo al caso activo, por el camino corto.
            const d = ((i - cur + N + N / 2) % N) - N / 2;
            const style: CSSProperties = {
              transform: `rotateY(${i * STEP}deg) translateZ(var(--r))`,
            };
            return (
              <button
                key={c.title}
                type="button"
                aria-label={`Ver ${c.title}`}
                aria-current={on ? "true" : undefined}
                tabIndex={Math.abs(d) <= 1 ? 0 : -1}
                onClick={() => !on && move(d)}
                className={`${styles.card} ${on ? styles.cardOn : ""}`}
                style={style}
              >
                <Image
                  src={c.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 580px, 78vw"
                  priority={i === 0}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 px-6 lg:px-14 flex flex-col items-center text-center" aria-live="polite">
        <div className="flex items-center gap-2" aria-hidden>
          {CASES.map((c, i) => (
            <span key={c.title} className={`${styles.dot} ${i === cur ? styles.dotOn : ""}`} />
          ))}
        </div>
        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.1em] text-[#00B2AC]">
          0{cur + 1} / 0{N} · {active.tag}
        </p>
        <h3
          className={`${styles.display} mt-2.5 font-extrabold text-[clamp(36px,4.4vw,64px)] leading-none tracking-[-0.03em]`}
        >
          {active.title}
        </h3>
        <p className="mt-4 max-w-[620px] min-h-[58px] text-brand-gray-300">{active.desc}</p>
      </div>
    </div>
  );
}
