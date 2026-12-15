
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Leaf,
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { authClient } from "../../../lib/auth-client";
import styles from "./page.module.css";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
        rememberMe: false,
      });

      if (result.error) {
        setError(
          "Prijava nije uspjela. Provjerite podatke i pokušajte ponovo."
        );
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError(
        "Došlo je do greške. Molimo pokušajte ponovo."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.loginPage}>
      <section className={styles.brandSection}>
        <div className={styles.brandLogo}>
          <Leaf size={36} strokeWidth={1.7} />
          <span>ZAEKO</span>
        </div>

        <div className={styles.brandContent}>
          <div className={styles.shieldIcon}>
            <ShieldCheck size={48} strokeWidth={1.5} />
          </div>

          <span className={styles.brandLabel}>
            ADMINISTRATORSKI PORTAL
          </span>

          <h1>
            Dobro došli u ZAEKO administraciju.
          </h1>

          <p>
            Upravljajte sadržajem, novostima,
            licencama i upitima na jednom mjestu.
          </p>
        </div>

        <div className={styles.brandFooter}>
          Zaštita • Ekologija • Projektovanje
        </div>
      </section>

      <section className={styles.formSection}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={18} />
          Povratak na sajt
        </Link>

        <div className={styles.formContainer}>
          <div className={styles.formHeading}>
            <span className={styles.formLabel}>
              SIGURAN PRISTUP
            </span>

            <h2>Prijava</h2>

            <p>
              Unesite podatke za pristup
              administratorskom panelu.
            </p>
          </div>

          <form
            className={styles.loginForm}
            onSubmit={handleSubmit}
          >
            {error && (
              <div className={styles.errorMessage} role="alert">
                <AlertCircle size={20} />
                <span>{error}</span>
              </div>
            )}

            <div className={styles.formGroup}>
              <label htmlFor="email">E-mail adresa</label>

              <div className={styles.inputWrapper}>
                <Mail size={20} />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Unesite e-mail adresu"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password">Lozinka</label>

              <div className={styles.inputWrapper}>
                <LockKeyhole size={20} />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Unesite lozinku"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? "Sakrij lozinku"
                      : "Prikaži lozinku"
                  }
                  disabled={loading}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className={styles.spinner}
                  />
                  Prijavljivanje...
                </>
              ) : (
                <>
                  Prijavite se
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className={styles.securityNote}>
            <ShieldCheck size={17} />
            Pristup isključivo ovlašćenim licima.
          </div>
        </div>

        <footer className={styles.formFooter}>
          © {new Date().getFullYear()} ZAEKO d.o.o. Bijeljina
        </footer>
      </section>
    </main>
  );
}
