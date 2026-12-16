
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Send,
  EyeOff,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import styles from "./NewsActions.module.css";

type NewsActionsProps = {
  id: string;
  title: string;
  published: boolean;
};

export function NewsActions({
  id,
  title,
  published,
}: NewsActionsProps) {
  const router = useRouter();

  const [loading, setLoading] = useState<
    "status" | "delete" | null
  >(null);

  const [error, setError] = useState("");

  async function handleStatusChange() {
    if (loading) return;

    setLoading("status");
    setError("");

    try {
      const response = await fetch(
        `/api/admin/novosti/${id}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            published: !published,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message || "Promjena statusa nije uspjela."
        );

        return;
      }

      router.refresh();
    } catch {
      setError("Došlo je do greške. Pokušajte ponovo.");
    } finally {
      setLoading(null);
    }
  }

  async function handleDelete() {
    if (loading) return;

    const confirmed = window.confirm(
      `Da li ste sigurni da želite trajno obrisati objavu "${title}"?`
    );

    if (!confirmed) return;

    setLoading("delete");
    setError("");

    try {
      const response = await fetch(
        `/api/admin/novosti/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message || "Brisanje nije uspjelo."
        );

        return;
      }

      router.refresh();
    } catch {
      setError("Došlo je do greške. Pokušajte ponovo.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className={styles.actionsContainer}>
      <div className={styles.actions}>
        <button
          type="button"
          className={
            published
              ? styles.unpublishButton
              : styles.publishButton
          }
          onClick={handleStatusChange}
          disabled={loading !== null}
          title={
            published
              ? "Povuci objavu"
              : "Objavi novost"
          }
        >
          {loading === "status" ? (
            <LoaderCircle
              size={16}
              className={styles.spinner}
            />
          ) : published ? (
            <EyeOff size={16} />
          ) : (
            <Send size={16} />
          )}

          {published ? "Povuci" : "Objavi"}
        </button>

        <button
          type="button"
          className={styles.deleteButton}
          onClick={handleDelete}
          disabled={loading !== null}
          title="Obriši novost"
          aria-label={`Obriši objavu: ${title}`}
        >
          {loading === "delete" ? (
            <LoaderCircle
              size={17}
              className={styles.spinner}
            />
          ) : (
            <Trash2 size={17} />
          )}
        </button>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
