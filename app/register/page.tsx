"use client";

import { useState, useRef, ChangeEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

type PassType = "full" | "single";
type Gender = "male" | "female";
type Attendance = "online" | "offline";
type IdType = "servis" | "employee";

interface FormState {
  firstName: string;
  lastName: string;
  age: string;
  position: string;
  gender: Gender;
  attendance: Attendance;
  passType: PassType;
  selectedDay: string;
  idType: IdType;
  orgName: string;
  orgCategory: string;
  address: string;
  servisPassId: string;
  employeeFile: File | null;
}

export default function RegisterPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    age: "",
    position: "",
    gender: "male",
    attendance: "offline",
    passType: "full",
    selectedDay: "Day 1",
    idType: "servis",
    orgName: "",
    orgCategory: "",
    address: "",
    servisPassId: "",
    employeeFile: null,
  });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    set("employeeFile", file);
    if (file) {
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress((p) => {
          if (p >= 100) { clearInterval(interval); return 100; }
          return p + 10;
        });
      }, 120);
    }
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/success");
  };

  const ORG_CATEGORIES = ["Government", "SOE", "Private Company", "Academia", "NGO"];
  const DAYS = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"];

  return (
    <div className={styles.wrapper}>
      <div className={styles.gridBg} aria-hidden="true" />

      {/* Header */}
      <header className={styles.header}>
        <Image
          src="/IMG-20260506-WA0032_2.jpg"
          alt="DTS26"
          width={200}
          height={60}
          className={styles.logoImg}
        />
        <h1 className={styles.headerTitle}>DTS Registration</h1>
        <div className={styles.eventMeta}>
          <div className={styles.metaItem}>
            <div className={`${styles.metaDot}`} />
            Brand Press Event
          </div>
          <span className={styles.metaSep}>|</span>
          <div className={styles.metaItem}>
            <div className={`${styles.metaDot} ${styles.cyber}`} />
            Skyline Tower, 25th Floor
          </div>
          <span className={styles.metaSep}>|</span>
          <div className={styles.metaItem}>
            <div className={`${styles.metaDot} ${styles.calendar}`} />
            Gates open 2:00 pm
          </div>
        </div>
      </header>

      {/* Form */}
      <main className={styles.main}>
        <div className={styles.card}>

          {/* ── Participant Information ─────────────────── */}
          <section className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Participant Information</h2>
            <div className={styles.grid2}>
              {/* First Name */}
              <div className={styles.field}>
                <label className={styles.label}>First Name</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Enter first name"
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                />
              </div>
              {/* Last Name */}
              <div className={styles.field}>
                <label className={styles.label}>Last Name</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Enter last name"
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                />
              </div>
              {/* Age */}
              <div className={styles.field}>
                <label className={styles.label}>Age</label>
                <input
                  className={styles.input}
                  type="number"
                  placeholder="Age"
                  min={16}
                  max={99}
                  value={form.age}
                  onChange={(e) => set("age", e.target.value)}
                />
              </div>
              {/* Position */}
              <div className={styles.field}>
                <label className={styles.label}>Position</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Position (type in)"
                  value={form.position}
                  onChange={(e) => set("position", e.target.value)}
                />
              </div>
            </div>
          </section>

          <div className={styles.divider} />

          {/* ── Gender & Pass ───────────────────────────── */}
          <section className={styles.formSection}>
            <div className={styles.grid2}>
              {/* Gender */}
              <div className={styles.field}>
                <label className={styles.label}>Gender</label>
                <div className={styles.toggleGroup}>
                  <button
                    type="button"
                    className={`${styles.toggleBtn} ${form.gender === "male" ? styles.active : ""}`}
                    onClick={() => set("gender", "male")}
                  >
                    Male
                  </button>
                  <button
                    type="button"
                    className={`${styles.toggleBtn} ${form.gender === "female" ? styles.active : ""}`}
                    onClick={() => set("gender", "female")}
                  >
                    Female
                  </button>
                </div>
              </div>

              {/* Attendance */}
              <div className={styles.field}>
                <label className={styles.label}>Attendance Details</label>
                <div className={styles.toggleGroup}>
                  <button
                    type="button"
                    className={`${styles.toggleBtn} ${form.attendance === "online" ? styles.active : ""}`}
                    onClick={() => set("attendance", "online")}
                  >
                    Online
                  </button>
                  <button
                    type="button"
                    className={`${styles.toggleBtn} ${form.attendance === "offline" ? styles.active : ""}`}
                    onClick={() => set("attendance", "offline")}
                  >
                    Offline
                  </button>
                </div>
              </div>
            </div>
          </section>

          <div className={styles.divider} />

          {/* ── Select Your Pass ─────────────────────────── */}
          <section className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Select Your Pass</h2>
            <div className={styles.radioGroup}>
              {/* Full Summit */}
              <label className={`${styles.radioLabel} ${form.passType === "full" ? styles.selected : ""}`}>
                <input
                  className={styles.radioInput}
                  type="radio"
                  name="passType"
                  checked={form.passType === "full"}
                  onChange={() => set("passType", "full")}
                />
                <span className={styles.radioText}>Full Summit Pass (Covers Days 1–5)</span>
                <span className={styles.radioBadge}>Recommended</span>
              </label>

              {/* Single Day */}
              <label className={`${styles.radioLabel} ${form.passType === "single" ? styles.selected : ""}`}>
                <input
                  className={styles.radioInput}
                  type="radio"
                  name="passType"
                  checked={form.passType === "single"}
                  onChange={() => set("passType", "single")}
                />
                <span className={styles.radioText}>Single Day Pass</span>
              </label>
            </div>

            {/* Day selector — shown only for Single Day */}
            <div className={`${styles.conditionalField} ${form.passType === "single" ? styles.visible : ""}`}>
              <div className={styles.field} style={{ marginTop: 16 }}>
                <label className={styles.label}>Select Day</label>
                <select
                  className={styles.select}
                  value={form.selectedDay}
                  onChange={(e) => set("selectedDay", e.target.value)}
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <div className={styles.divider} />

          {/* ── Organization ─────────────────────────────── */}
          <section className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Organisation &amp; Position</h2>
            <div className={styles.grid2}>
              <div className={styles.field}>
                <label className={styles.label}>Organisation Name</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Organisation name"
                  value={form.orgName}
                  onChange={(e) => set("orgName", e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Category</label>
                <select
                  className={styles.select}
                  value={form.orgCategory}
                  onChange={(e) => set("orgCategory", e.target.value)}
                >
                  <option value="">Select category</option>
                  {ORG_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className={`${styles.field} ${styles.gridFull}`}>
                <label className={styles.label}>Residential Address</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Enter your residential address"
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                />
              </div>
            </div>
          </section>

          <div className={styles.divider} />

          {/* ── Business ID / Employee ID ─────────────────── */}
          <section className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Identity Verification</h2>

            {/* Switch row */}
            <div className={styles.switchRow}>
              <span className={`${styles.switchLabel} ${form.idType === "servis" ? styles.active : ""}`}>
                Servis Pass ID
              </span>
              <div
                className={`${styles.switchTrack} ${form.idType === "employee" ? styles.on : ""}`}
                onClick={() => set("idType", form.idType === "servis" ? "employee" : "servis")}
                role="switch"
                aria-checked={form.idType === "employee"}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    set("idType", form.idType === "servis" ? "employee" : "servis");
                  }
                }}
              >
                <div className={styles.switchThumb} />
              </div>
              <span className={`${styles.switchLabel} ${form.idType === "employee" ? styles.active : ""}`}>
                Use Employee ID
              </span>
            </div>

            {/* Servis Pass input (visible when servis) */}
            <div className={`${styles.conditionalField} ${form.idType === "servis" ? styles.visible : ""}`}>
              <div className={styles.field}>
                <label className={styles.label}>Servis Pass ID</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Enter Servis Pass ID"
                  value={form.servisPassId}
                  onChange={(e) => set("servisPassId", e.target.value)}
                />
              </div>
            </div>

            {/* Employee ID upload (visible when employee) */}
            <div className={`${styles.uploadSection} ${form.idType === "employee" ? styles.visible : ""}`}>
              <div
                className={`${styles.uploadArea} ${form.employeeFile ? styles.hasFile : ""}`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className={styles.fileInput}
                  onChange={handleFileChange}
                />
                <span className={styles.uploadIcon}>
                  {form.employeeFile ? "✅" : "⬆️"}
                </span>
                <p className={styles.uploadTitle}>
                  {form.employeeFile ? "File Selected" : "Upload Employee ID"}
                </p>
                <p className={styles.uploadSub}>
                  {form.employeeFile
                    ? "Click to change file"
                    : "Choose from camera, photos, or documents"}
                </p>
                <p className={styles.uploadFormats}>
                  Acceptable formats: .pdf, .jpg, .png (Max 10MB)
                </p>
              </div>

              {form.employeeFile && (
                <div className={styles.fileName}>
                  <span>📄</span>
                  {form.employeeFile.name}
                </div>
              )}

              {form.employeeFile && (
                <div className={styles.progressWrap}>
                  <div
                    className={styles.progressBar}
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}
            </div>
          </section>

          {/* ── Submit ───────────────────────────────────── */}
          <div className={styles.submitWrap}>
            <button
              type="button"
              className={styles.submitBtn}
              onClick={handleSubmit}
            >
              Complete Registration
            </button>
            <p className={styles.submitNote}>
              By completing registration you agree to the DTS26<br />
              Terms &amp; Conditions and Privacy Policy.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
