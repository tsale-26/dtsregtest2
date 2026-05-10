"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

// Deterministic particles to avoid hydration mismatch
const PARTICLES = [
  { left: "12%", top: "18%", dur: "5s", delay: "0s" },
  { left: "85%", top: "22%", dur: "7s", delay: "1s" },
  { left: "65%", top: "75%", dur: "4.5s", delay: "2s" },
  { left: "30%", top: "60%", dur: "6s", delay: "0.5s" },
  { left: "90%", top: "55%", dur: "5.5s", delay: "1.5s" },
  { left: "20%", top: "40%", dur: "8s", delay: "3s" },
  { left: "75%", top: "35%", dur: "4s", delay: "2.5s" },
  { left: "50%", top: "88%", dur: "6.5s", delay: "0.8s" },
  { left: "5%",  top: "80%", dur: "5s", delay: "1.2s" },
  { left: "40%", top: "10%", dur: "7s", delay: "3.5s" },
];

export default function Home() {
  return (
    <main className={styles.wrapper}>
      {/* Animated grid */}
      <div className={styles.gridBg} aria-hidden="true" />

      {/* Hero background image */}
      <div className={styles.heroBg} aria-hidden="true">
        <Image
          src="/IMG-20260506-WA0032_2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>

      {/* Vignette overlay */}
      <div className={styles.vignette} aria-hidden="true" />

      {/* Scanline */}
      <div className={styles.scanline} aria-hidden="true" />

      {/* Floating particles */}
      <div className={styles.particles} aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              left: p.left,
              top: p.top,
              "--dur": p.dur,
              "--delay": p.delay,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Corner decorations */}
      <div className={`${styles.cornerDecor} ${styles.cornerTL}`} aria-hidden="true" />
      <div className={`${styles.cornerDecor} ${styles.cornerBR}`} aria-hidden="true" />

      {/* Main content */}
      <div className={styles.content}>
        {/* Logo */}
        <div className={styles.logoWrap}>
          <Image
            src="/IMG-20260506-WA0032_2.jpg"
            alt="DTS26 — Digital Transformation Summit 2026"
            width={320}
            height={100}
            className={styles.logoImg}
            priority
          />
        </div>

        {/* Headline */}
        <div className={styles.headline}>
          <p className={styles.eyebrow}>Registration Portal</p>
          <h1 className={styles.title}>
            Digital Transformation
            <span className={styles.titleAccent}>Summit 2026</span>
          </h1>
          <p className={styles.subtitle}>
            Join industry leaders at the forefront of digital innovation.
            Secure your seat at the most anticipated tech event of the year.
          </p>
        </div>

        {/* Event meta */}
        <div className={styles.metaRow}>
          <div className={styles.metaPill}>
            <span className={styles.metaIcon}>🕑</span>
            Brand Press Event
          </div>
          <div className={styles.metaPill}>
            <span className={styles.metaIcon}>📍</span>
            Skyline Tower, 25th Floor
          </div>
          <div className={styles.metaPill}>
            <span className={styles.metaIcon}>📅</span>
            Gates open 2:00 pm
          </div>
        </div>

        {/* CTA */}
        <div className={styles.ctaWrap}>
          <Link href="/register" className={styles.ctaBtn}>
            Start Registration
            <span className={styles.ctaArrow}>→</span>
          </Link>
        </div>
      </div>

      <p className={styles.footer}>Digital Transformation Summit 2026 · DTS26</p>
    </main>
  );
}
