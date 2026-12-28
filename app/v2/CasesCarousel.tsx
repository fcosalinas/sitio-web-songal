"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { PROJECTS } from "../components/Portfolio";
import styles from "./v2.module.css";

// Misma fuente que el portafolio del home, para que /v2 no quede desfasada.
const CASES = PROJECTS;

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
    "w-14 h-14 rounded-full border border-brand-gray-400 text-white transition-colors hover:bg-brand-teal hover:border-brand-teal hover:text-brand-dark";

  return (
    <div>
      <div className="px-6 lg:px-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <p className="font-mono text-[13px] font-medium uppercase tracking-[0.1em] text-brand-teal">
            Casos reales
          </p>
          <h2
            className={`${styles.display} mt-4 max-w-[820px] font-black text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-[-0.03em]`}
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
        <p className="mt-7 font-mono text-[13px] font-medium uppercase tracking-[0.1em] text-brand-teal">
          {String(cur + 1).padStart(2, "0")} / {String(N).padStart(2, "0")} · {active.tag}
        </p>
        <h3
          className={`${styles.display} mt-2.5 font-extrabold text-[clamp(36px,4.4vw,64px)] leading-none tracking-[-0.03em]`}
        >
          {active.title}
        </h3>
        <p className="mt-4 max-w-[620px] text-brand-gray-300">{active.desc}</p>
        <div className="mt-3 min-h-[29px] text-brand-gray-300">
          {!active.note && active.href && (
            <a
              href={active.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-teal underline-offset-4 hover:underline"
            >
              Visitar sitio ↗
            </a>
          )}
          {active.note && (
            <p>
              {active.note.text}{" "}
              <a
                href={active.note.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-teal underline-offset-4 hover:underline"
              >
                {active.note.label} ↗
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
