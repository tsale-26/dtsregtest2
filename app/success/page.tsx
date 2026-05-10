"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function SuccessPage() {
  return (
    <main className={styles.wrapper}>
      <div className={styles.gridBg} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      {/* Corner decorations */}
      <div className={styles.cornerTL} aria-hidden="true" />
      <div className={styles.cornerBR} aria-hidden="true" />

      <div className={styles.content}>
        {/* Logo */}
        <div className={styles.logoWrap}>
          <Image
            src="/IMG-20260506-WA0032_2.jpg"
            alt="DTS26 — Digital Transformation Summit 2026"
            width={260}
            height={80}
            className={styles.logoImg}
          />
        </div>

        {/* Check icon */}
        <div className={styles.checkRing}>
          <span className={styles.checkIcon}>✓</span>
        </div>

        {/* Text */}
        <div className={styles.textWrap}>
          <p className={styles.tagline}>Registration Complete</p>
          <h1 className={styles.heading}>
            Thank you for registering for the{" "}
            <span className={styles.headingAccent}>DTS 26.</span>
            <br />
            See you there!
          </h1>
          <p className={styles.sub}>
            Your registration has been confirmed. Check your email for
            event details and your digital pass.
          </p>
        </div>

        <div className={styles.line} aria-hidden="true" />

        {/* Event details */}
        <div className={styles.detailCard}>
          <div className={styles.detailRow}>
            <div className={styles.detailDot} />
            Brand Press Event — Digital Transformation Summit 2026
          </div>
          <div className={styles.detailRow}>
            <div className={`${styles.detailDot} ${styles.cyber}`} />
            Skyline Tower, 25th Floor
          </div>
          <div className={styles.detailRow}>
            <div className={`${styles.detailDot} ${styles.cyber}`} />
            Gates open at 2:00 PM
          </div>
        </div>

        {/* Return button */}
        <div className={styles.btnWrap}>
          <Link href="/" className={styles.returnBtn}>
            ← Return to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
