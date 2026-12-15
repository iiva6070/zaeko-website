
import { redirect } from "next/navigation";

import {
  Newspaper,
  FileCheck,
  FilePenLine,
  Plus,
} from "lucide-react";

import { prisma } from "../../../../lib/prisma";
import { getAdminSession } from "../../../../lib/require-admin";

import styles from "./page.module.css";
import Link from "next/link";

const categoryLabels = {
  LICENCE: "Licence",
  AKTIVNOSTI: "Aktivnosti",
  STRUCNI_CLANCI: "Stručni članci",
};

export default async function AdminNewsPage() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const news = await prisma.news.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      category: true,
      published: true,
      createdAt: true,
    },
  });

  const totalNews = news.length;

  const publishedNews = news.filter(
    (item) => item.published
  ).length;

  const draftNews = totalNews - publishedNews;

  const statistics = [
    {
      title: "Ukupno objava",
      value: totalNews,
      icon: Newspaper,
    },
    {
      title: "Objavljene novosti",
      value: publishedNews,
      icon: FileCheck,
    },
    {
      title: "Nacrti",
      value: draftNews,
      icon: FilePenLine,
    },
  ];

  return (
    <div className={styles.newsPage}>
      <section className={styles.pageHeading}>
        <h1>Novosti</h1>

        <p>
          Upravljanje objavama i aktuelnostima sajta.
        </p>
      </section>

      <section className={styles.statisticsGrid}>
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className={styles.statCard}
            >
              <div className={styles.statIcon}>
                <Icon size={25} strokeWidth={1.8} />
              </div>

              <div className={styles.statInfo}>
                <strong>{item.value}</strong>
                <span>{item.title}</span>
              </div>
            </article>
          );
        })}
      </section>

      <section className={styles.newsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Sve objave</h2>

            <p>
              Pregled i upravljanje kreiranim novostima.
            </p>
          </div>

         <Link
                href="/admin/novosti/nova"
                className={styles.addButton}
                >
                <Plus size={20} />
                Nova objava
                </Link>
        </div>

        {news.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <Newspaper size={36} strokeWidth={1.5} />
            </div>

            <h3>Nema kreiranih objava</h3>

            <p>
              Ovdje će biti prikazane sve novosti
              koje kreirate.
            </p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.newsTable}>
              <thead>
                <tr>
                  <th>Naslov</th>
                  <th>Kategorija</th>
                  <th>Datum kreiranja</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {news.map((item) => (
                  <tr key={item.id}>
                    <td className={styles.newsTitle}>
                      {item.title}
                    </td>

                    <td>
                      {categoryLabels[item.category]}
                    </td>

                    <td>
                      {item.createdAt.toLocaleDateString(
                        "sr-Latn-BA",
                        {
                          timeZone: "Europe/Sarajevo",
                        }
                      )}
                    </td>

                    <td>
                      <span
                        className={
                          item.published
                            ? styles.publishedStatus
                            : styles.draftStatus
                        }
                      >
                        {item.published
                          ? "Objavljeno"
                          : "Nacrt"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
