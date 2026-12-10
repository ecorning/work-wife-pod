"use client";

import { useRef, useState, type FormEvent } from "react";
import styles from "./landing.module.css";

export default function Home() {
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
    <div className={styles.landing}>
      <section className={styles.hero} aria-labelledby="work-wife-title">
        <h1 id="work-wife-title" className={styles.wordmark}><span>WORK</span><span>WIFE</span></h1>
        <p className={styles.tagline}>IF YOU HAVE 99 PROBLEMS, WORK IS PROBABLY ONE</p>
      </section>
      <footer className={styles.footer}>
        <a href="mailto:advice@workwifepod.com">CONTACT US</a>
        <span className={styles.comingSoon}>COMING SOON</span>
        <button ref={trigger} type="button" onClick={() => dialog.current?.showModal()}>SIGN UP FOR EARLY ACCESS</button>
      </footer>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="signup-title"
        onClose={() => trigger.current?.focus()}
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
