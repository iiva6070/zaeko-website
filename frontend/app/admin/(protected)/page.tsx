
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import {
  Newspaper,
  FileCheck,
  ShieldCheck,
  Mail,
} from "lucide-react";

import { auth } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";
import styles from "./page.module.css";

export default async function AdminDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || session.user.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const [totalNews, publishedNews, recentNews] =
    await Promise.all([
      prisma.news.count(),

      prisma.news.count({
        where: {
          published: true,
        },
      }),

      prisma.news.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        select: {
          id: true,
          title: true,
          published: true,
          createdAt: true,
        },
      }),
    ]);

  const statistics = [
    {
      title: "Ukupno novosti",
      value: totalNews,
      description: "Sve kreirane objave",
      icon: Newspaper,
    },
    {
      title: "Objavljene novosti",
      value: publishedNews,
      description: "Vidljive na sajtu",
      icon: FileCheck,
    },
    {
      title: "Rješenja i licence",
      value: "—",
      description: "Modul u pripremi",
      icon: ShieldCheck,
    },
    {
      title: "Kontakt upiti",
      value: "—",
      description: "Modul u pripremi",
      icon: Mail,
    },
  ];

  return (
    <div className={styles.dashboard}>
      <section className={styles.pageHeading}>
        <div>
            <h1>Kontrolna tabla</h1>
            <p>Pregled sadržaja i aktivnosti sajta.</p>
        </div>
        </section>
      

     
      <section className={styles.statisticsGrid}>
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className={styles.statCard}
            >
              <div className={styles.statTop}>
                <div className={styles.statIcon}>
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <strong>{item.value}</strong>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          );
        })}
      </section>

      <section className={styles.recentSection}>
        <div className={styles.sectionHeading}>
          <div>
            <h2>Posljednje objave</h2>
            <p>Pregled nedavno kreiranih novosti.</p>
          </div>

          <Newspaper size={23} />
        </div>

        {recentNews.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <Newspaper size={32} strokeWidth={1.5} />
            </div>

            <h3>Još uvijek nema objava u bazi</h3>

            <p>
              Ovdje će biti prikazane novosti
              nakon njihovog kreiranja.
            </p>
          </div>
        ) : (
          <div className={styles.newsList}>
            {recentNews.map((news) => (
              <div
                key={news.id}
                className={styles.newsRow}
              >
                <div className={styles.newsInfo}>
                  <strong>{news.title}</strong>

                  <span>
                    {news.createdAt.toLocaleDateString(
                      "sr-Latn-BA",
                      {
                        timeZone: "Europe/Sarajevo",
                      }
                    )}
                  </span>
                </div>

                <span
                  className={
                    news.published
                      ? styles.publishedStatus
                      : styles.draftStatus
                  }
                >
                  {news.published
                    ? "Objavljeno"
                    : "Nacrt"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
