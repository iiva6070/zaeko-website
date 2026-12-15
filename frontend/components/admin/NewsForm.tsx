
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import {
  Save,
  Send,
  ImagePlus,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import styles from "./NewsForm.module.css";

export function NewsForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  const [saving, setSaving] = useState(false);
  const [publishMode, setPublishMode] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (saving) return;

    const submitter = (
      event.nativeEvent as SubmitEvent
    ).submitter as HTMLButtonElement | null;

    const published = submitter?.value === "publish";

    setSaving(true);
    setPublishMode(published);
    setError("");

    try {
      const response = await fetch("/api/admin/novosti", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title,
          category,
          description,
          content,
          published,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message || "Čuvanje objave nije uspjelo."
        );

        return;
      }

      router.replace("/admin/novosti");
      router.refresh();
    } catch {
      setError(
        "Došlo je do greške. Pokušajte ponovo."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      <div className={styles.formGrid}>
        <section className={styles.formCard}>
          <div className={styles.cardHeading}>
            <h2>Sadržaj objave</h2>

            <p>Unesite osnovne informacije i tekst novosti.</p>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="title">
              Naslov objave *
            </label>

            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Unesite naslov objave"
              minLength={3}
              maxLength={150}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="category">
              Kategorija *
            </label>

            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">
                Odaberite kategoriju
              </option>

              <option value="LICENCE">
                Licence
              </option>

              <option value="AKTIVNOSTI">
                Aktivnosti
              </option>

              <option value="STRUCNI_CLANCI">
                Stručni članci
              </option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description">
              Kratak opis *
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Unesite kratak opis novosti..."
              rows={4}
              minLength={10}
              maxLength={300}
              required
            />

            <span className={styles.characterCount}>
              {description.length} / 300 karaktera
            </span>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="content">
              Sadržaj objave *
            </label>

            <textarea
              id="content"
              className={styles.contentInput}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Unesite kompletan sadržaj objave..."
              rows={12}
              minLength={10}
              maxLength={50000}
              required
            />
          </div>

          <p className={styles.requiredNote}>
            * Obavezna polja
          </p>
        </section>

        <div className={styles.sideColumn}>
          <section className={styles.formCard}>
            <div className={styles.cardHeading}>
              <h2>Naslovna fotografija</h2>

              <p>Fotografija koja prati objavu.</p>
            </div>

            <div className={styles.uploadPlaceholder}>
              <ImagePlus size={36} strokeWidth={1.5} />

              <strong>Dodavanje fotografije</strong>

              <span>Funkcionalnost je u pripremi.</span>
            </div>
          </section>

          <section className={styles.formCard}>
            <div className={styles.cardHeading}>
              <h2>Objavljivanje</h2>

              <p>
                Sačuvajte novost kao nacrt ili je označite
                kao objavljenu.
              </p>
            </div>

            {error && (
              <div className={styles.error} role="alert">
                <AlertCircle size={20} />
                <span>{error}</span>
              </div>
            )}

            <div className={styles.actions}>
              <button
                type="submit"
                value="draft"
                className={styles.draftButton}
                disabled={saving}
              >
                {saving && !publishMode ? (
                  <LoaderCircle
                    size={19}
                    className={styles.spinner}
                  />
                ) : (
                  <Save size={19} />
                )}

                {saving && !publishMode
                  ? "Čuvanje..."
                  : "Sačuvaj kao nacrt"}
              </button>

              <button
                type="submit"
                value="publish"
                className={styles.publishButton}
                disabled={saving}
              >
                {saving && publishMode ? (
                  <LoaderCircle
                    size={19}
                    className={styles.spinner}
                  />
                ) : (
                  <Send size={19} />
                )}

                {saving && publishMode
                  ? "Objavljivanje..."
                  : "Objavi novost"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
