"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import styles from "./landing.module.css";

const palettes = [
  {
    "name": "Signature blue",
    "background": "#122cb0",
    "ink": "#ffffff",
    "accent": "#122cb0"
  },
  {
    "name": "Plum",
    "background": "#4c1130",
    "ink": "#ffffff",
    "accent": "#4c1130"
  },
  {
    "name": "Yellow",
    "background": "#ffd83d",
    "ink": "#20124d",
    "accent": "#20124d"
  },
  {
    "name": "Green",
    "background": "#498f2b",
    "ink": "#ffffff",
    "accent": "#498f2b"
  },
  {
    "name": "Deep purple",
    "background": "#20124d",
    "ink": "#ffffff",
    "accent": "#20124d"
  },
  {
    "name": "Deep teal",
    "background": "#133c4e",
    "ink": "#ffffff",
    "accent": "#133c4e"
  },
  {
    "name": "Lavender",
    "background": "#d9d2e9",
    "ink": "#20124d",
    "accent": "#20124d"
  },
  {
    "name": "Red",
    "background": "#cb1c1c",
    "ink": "#ffffff",
    "accent": "#cb1c1c"
  },
  {
    "name": "Orange",
    "background": "#e65615",
    "ink": "#ffffff",
    "accent": "#e65615"
  },
  {
    "name": "Mint and hot pink",
    "background": "#c8f5dc",
    "ink": "#cc007a",
    "accent": "#cc007a"
  },
  {
    "name": "Sky blue and navy",
    "background": "#87c9f5",
    "ink": "#06164f",
    "accent": "#06164f"
  }
];

const problems = [
  "BAD BOSS?",
  "NEGOTIATING A RAISE?",
  "INTERVIEW STAGE FRIGHT?",
  "ANNOYING CO-WORKER?",
  "SEARCHING FOR LIFE'S MEANING?",
  "HIRING YOUR FIRST TEAM?",
  "NAVIGATING OFFICE BEEF?",
  "GOSSIPY COWORKERS?",
  "BATTLING BURNOUT?",
  "DEBATING EMAIL ETIQUETTE?"
];

export default function Home() {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const lastColorChange = useRef(0);
  const palette = palettes[paletteIndex];
  function changeColors() {
    const now = Date.now();
    if (now - lastColorChange.current < 300) return;
    lastColorChange.current = now;
    setPaletteIndex(current => {
      const currentIsWhite = palettes[current].ink === "#ffffff";
      const candidates = palettes
        .map((entry, index) => ({ entry, index }))
        .filter(({ entry }) => (entry.ink === "#ffffff") !== currentIsWhite);
      return candidates[Math.floor(Math.random() * candidates.length)].index;
    });
  }
  const [paused, setPaused] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: String(data.get("firstName") || "").trim(),
          lastName: String(data.get("lastName") || "").trim(),
          email: String(data.get("email") || "").trim(),
          phone: "",
        }),
      });
      if (!response.ok) throw new Error("Sign-up failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={styles.landing}
      data-palette={palette.name}
      style={{ "--palette-bg": palette.background, "--palette-ink": palette.ink, "--palette-accent": palette.accent } as CSSProperties}
      onClick={event => {
        const target = event.target as HTMLElement;
        if (target.closest("a, button, input, textarea, select, label, dialog") || window.getSelection()?.toString()) return;
        changeColors();
      }}>
      <div className={styles.firstPage}>
      <section className={styles.hero} aria-labelledby="work-wife-title">
        <h1 id="work-wife-title" className={styles.wordmark}><span>WORK</span><span>WIFE</span></h1>
      </section>
      <footer className={styles.footer}>
        <a href="mailto:advice@workwifepod.com">CONTACT US</a>
        <span className={styles.comingSoon}>COMING SOON</span>
        <button ref={trigger} type="button" onClick={() => dialog.current?.showModal()}>SIGN UP FOR EARLY ACCESS</button>
      </footer>
      </div>
      <section className={styles.problemsPage} aria-label="Work problems">
        <div className={styles.problemWindow}>
          <div className={styles.problemTrack} style={{ animationPlayState: paused ? "paused" : "running" }}>
            {Array.from({ length: 6 }, (_, copy) => (
              <div className={styles.problemGroup} key={copy} aria-hidden={copy > 0 ? true : undefined}>
                {problems.map(problem => <p key={problem}>{problem}</p>)}
              </div>
            ))}
          </div>
        </div>
        <button type="button" className={styles.motionToggle} onClick={() => setPaused(!paused)} aria-label={paused ? "Resume scrolling problems" : "Pause scrolling problems"}><svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="currentColor">{paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zm6 0h4v14h-4z" />}</svg></button>
      </section>
      <section className={styles.secondPage} aria-labelledby="work-wife-tagline">
        <h2 id="work-wife-tagline" className={styles.statement}>
          <span>If you have 99</span>
          <span>problems,</span>
          <span>work is</span>
          <span>probably one</span>
        </h2>
        <nav className={styles.socials} aria-label="Follow Work Wife">
          <a href="https://instagram.com/work.wife.pod" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg></a>
<a href="https://tiktok.com/@work.wife.pod" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><svg aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.15a8.16 8.16 0 005.58 2.18v-3.45a4.85 4.85 0 01-3.77-1.8 4.83 4.83 0 003.77-2.77z" />
              </svg></a>
<button type="button" aria-label="Spotify — get launch updates" onClick={() => dialog.current?.showModal()}><svg aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
              </svg></button>
<button type="button" aria-label="Apple Podcasts — get launch updates" onClick={() => dialog.current?.showModal()}><svg aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0zm6.525 2.568c4.988 0 8.94 3.858 9.166 8.81a8.995 8.995 0 01-.711 4.14 9.263 9.263 0 01-1.874 2.78c-.309.327-.727.113-.727-.326a4.66 4.66 0 00-.108-.96 1.2 1.2 0 00-.349-.587 7.418 7.418 0 001.622-2.477 7.187 7.187 0 00.509-3.09c-.206-3.868-3.37-6.985-7.244-7.135a7.489 7.489 0 00-5.478 2.088 7.32 7.32 0 00-2.253 5.181c.013 1.253.363 2.472.999 3.536a7.035 7.035 0 001.482 1.834 1.2 1.2 0 00-.246.482 4.66 4.66 0 00-.149 1.065c0 .439-.418.653-.727.326a9.065 9.065 0 01-2.585-6.748c.012-5.142 4.295-9.29 9.473-9.119zm.022 3.87a5.143 5.143 0 013.806 1.527 5.065 5.065 0 011.562 3.744 5.3 5.3 0 01-.47 2.163 5.02 5.02 0 01-.834 1.29c-.235.267-.584.12-.584-.241a4.67 4.67 0 00-.217-1.188 1.2 1.2 0 00-.364-.509 3.282 3.282 0 00.423-.93 3.357 3.357 0 00.135-1.14c-.075-1.67-1.48-3.034-3.152-3.058a3.29 3.29 0 00-2.395.952 3.262 3.262 0 00-.985 2.393c.012.423.105.84.272 1.226a3.3 3.3 0 00.326.628 1.2 1.2 0 00-.282.413 4.67 4.67 0 00-.258 1.276c0 .362-.349.508-.584.242a5.302 5.302 0 01-1.304-3.453 5.282 5.282 0 011.414-3.715 5.143 5.143 0 013.811-1.62zm.006 3.833a1.844 1.844 0 011.315.552 1.82 1.82 0 01.545 1.31c0 .456-.173.88-.468 1.21a1.82 1.82 0 01-.495.379c.104.29.19.651.253 1.06.108.7.163 1.514.163 2.318 0 1.553-.323 2.596-1.313 2.596s-1.313-1.043-1.313-2.596c0-.804.055-1.618.163-2.318.063-.41.15-.77.253-1.06a1.82 1.82 0 01-.963-1.588c0-.497.196-.972.545-1.311a1.844 1.844 0 011.315-.552z" />
              </svg></button>
<button type="button" aria-label="YouTube — get launch updates" onClick={() => dialog.current?.showModal()}><svg aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg></button>
        </nav>
      </section>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="signup-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current?.close();
          }
        }}>
        <button type="button" className={styles.close} aria-label="Close signup" onClick={() => dialog.current?.close()}>×</button>
        {status === "success" ? (
          <div role="status">
            <h2 id="signup-title">YOU&apos;RE ON THE LIST!</h2>
            <p>We&apos;ll be in touch when Work Wife launches.</p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 id="signup-title">GET EARLY ACCESS</h2>
            <p>Be the first to know when Work Wife launches.</p>
            <div className={styles.names}>
              <label>First name<input name="firstName" autoComplete="given-name" required maxLength={100} /></label>
              <label>Last name<input name="lastName" autoComplete="family-name" required maxLength={100} /></label>
            </div>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <button className={styles.submit} type="submit" disabled={status === "sending"}>{status === "sending" ? "SIGNING UP…" : "SIGN UP"}</button>
            {status === "error" && <p role="alert">Something went wrong. Please try again.</p>}
          </form>
        )}
      </dialog>
    </div>
  );
}
