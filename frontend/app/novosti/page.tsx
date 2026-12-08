"use client";

import { useState } from "react";
import Image from "next/image";

import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

import {
  CalendarDays,
  ArrowRight,
  Newspaper,
} from "lucide-react";

import styles from "./page.module.css";

const categories = [
  "Sve novosti",
  "Licence",
  "Aktivnosti",
  "Stručni članci",
];

const news = [
  {
    id: 1,
    slug: "rjesenje-zastita-od-pozara-2026",
    title: "Novo rješenje iz oblasti zaštite od požara",
    category: "Licence",
    date: "16.04.2026.",
    image: "/images/zastita-od-pozara-hero.png",
    description:
      "Preduzeću ZAEKO izdato je rješenje za vršenje poslova izrade elaborata zaštite od požara uz tehničku dokumentaciju za građenje objekata.",
  },
  {
    id: 2,
    slug: "licenca-radna-sredina-2026",
    title: "Licenca za ispitivanje uslova radne sredine",
    category: "Licence",
    date: "09.02.2026.",
    image: "/images/zastita-na-radu-hero.png",
    description:
      "Preduzeću ZAEKO izdata je licenca za ispitivanje fizičkih, hemijskih i bioloških štetnosti i mikroklime na period od četiri godine.",
  },
];

export default function Novosti() {
  const [activeCategory, setActiveCategory] =
    useState("Sve novosti");

  const filteredNews =
    activeCategory === "Sve novosti"
      ? news
      : news.filter(
          (item) => item.category === activeCategory
        );

  return (
    <>
      <Navbar />

      <main>
        {/* NASLOVNA SEKCIJA */}

        <section className={styles.hero}>
          <div className={styles.heroContainer}>
            <div className={styles.heroContent}>
              <span className={styles.heroLabel}>
                ZAEKO — AKTUELNOSTI
              </span>

              <h1>Novosti</h1>

              <div className={styles.heroLine} />

              <p>
                Budite u toku sa aktivnostima našeg
                preduzeća, stručnim informacijama i
                aktuelnim obavještenjima.
              </p>
            </div>
          </div>
        </section>

        {/* SEKCIJA NOVOSTI */}

        <section className={styles.newsSection}>
          <div className={styles.newsContainer}>
            <div className={styles.newsHeading}>
              <span className={styles.sectionLabel}>
                AKTUELNOSTI
              </span>

              <h2>Najnovije objave</h2>

              <p>
                Informacije o radu preduzeća,
                stručnim ovlašćenjima i aktuelnostima
                iz naših oblasti djelatnosti.
              </p>
            </div>

            {/* FILTER KATEGORIJA */}

            <div className={styles.categories}>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  className={`${styles.categoryButton} ${
                    activeCategory === category
                      ? styles.activeCategory
                      : ""
                  }`}
                  onClick={() =>
                    setActiveCategory(category)
                  }
                >
                  {category}
                </button>
              ))}
            </div>

            {/* KARTICE NOVOSTI */}

            {filteredNews.length > 0 ? (
              <div className={styles.newsGrid}>
                {filteredNews.map((item) => (
                  <article
                    key={item.id}
                    className={styles.newsCard}
                  >
                    <div className={styles.newsImage}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 600px) 90vw,
                               (max-width: 1000px) 45vw,
                               33vw"
                      />

                      <span className={styles.newsCategory}>
                        {item.category}
                      </span>
                    </div>

                    <div className={styles.newsContent}>
                      <div className={styles.newsDate}>
                        <CalendarDays size={15} />
                        <span>{item.date}</span>
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>

                      <a
                        href="/rjesenja-i-licence"
                        className={styles.readMore}
                      >
                        Pogledajte rješenja i licence
                        <ArrowRight size={18} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <Newspaper size={45} strokeWidth={1.3} />

                <h3>Trenutno nema objava</h3>

                <p>
                  Nove objave u ovoj kategoriji
                  biće dostupne uskoro.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}