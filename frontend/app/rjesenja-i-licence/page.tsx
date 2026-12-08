import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

import {
  Leaf,
  ShieldCheck,
  FileCheck,
  Flame,
  Check,
  FileText,
  ExternalLink,
} from "lucide-react";

import styles from "./page.module.css";

type LicenseItem = {
  name: string;
  number: string;
  date: string;
  validUntil?: string;
  documentNumber?: string;
  pdf?: string;
  details?: string[];
};

type LicenseGroup = {
  title: string;
  icon: typeof Leaf;
  items: LicenseItem[];
};

const licenseGroups: LicenseGroup[] = [
  
    {
  title: "Zaštita životne sredine",
  icon: Leaf,
  items: [
    {
      name: "Licenca za obavljanje djelatnosti iz oblasti zaštite životne sredine",
      number: "28-E/07",
      date: "08.12.2023.",
      //validUntil: "08.12.2027.",
      pdf: "/documents/licence/ekologija-2023.pdf",
    },
    {
      name: "Rješenje o ispunjenosti uslova za obavljanje djelatnosti iz oblasti zaštite životne sredine",
      number: "15.4.1-96-215/23",
      date: "08.12.2023.",
      pdf: "/documents/licence/ekologija-2023.pdf",
    },
  ],

  },
  {
    title: "Zaštita na radu",
    icon: ShieldCheck,
    items: [
      {
        name: "Rješenje o ispunjenosti uslova za obavljanje djelatnosti u smislu propisa o zaštiti na radu, procjene rizika, za vršenje periodičnih pregleda i ispitivanje sredstava rada i opreme, električnih i gromobranskih instalacija, fizičkih, hemijskih i bioloških štetnosti, sredstava opreme lične zaštite i osposobljavanje radnika za bezbjedan rad",
        number: "9-O/2017",
        date: "02.06.2017.",
      },
      {
        name: "Licenca za mjerenje fizičkih, hemijskih i bioloških štetnosti i mikroklime – uslova radne sredine",
        number: "1-URS/2026",
        date: "09.02.2026.",
         pdf: "/documents/licence/radna-sredina-2026.pdf",
      },
      {
        name: "Licenca iz oblasti zaštite na radu u prostoru ugroženom eksplozivnom atmosferom",
        number: "1/18",
        date: "12.02.2018.",
        details: [
          "Vođenje poslova zaštite na radu kod poslodavaca koji imaju prostor ugrožen eksplozivnom atmosferom",
          "Osposobljavanje radnika za bezbjedan rad koji rade ili borave u prostoru ugroženom eksplozivnom atmosferom",
          "Izrada Akta o procjeni rizika kod poslodavca u prostoru ugroženom eksplozivnom atmosferom",
          "Obavljanje preventivnih i periodičnih pregleda i ispitivanja sredstava za rad i uslova radne sredine, u smislu zaštite na radu, u prostoru ugroženom eksplozivnom atmosferom",
        ],
      },
      {
          name: "Licenca za obavljanje poslova zaštite i zdravlja na radu, pregleda i ispitivanja sredstava za rad i sredstava i opreme za ličnu zaštitu na radu",
          number: "8/2025",
          date: "13.06.2025.",
          validUntil: "13.06.2029.",
          documentNumber: "16-04/3-170-267/2025",
          pdf: "/documents/licence/zastita-na-radu-2025.pdf",
        },
    ],
  },
  {
    title: "Tehnička dokumentacija i ispitivanja",
    icon: FileCheck,
    items: [
      {
        name: "Licenca za izradu tehničke dokumentacije – mašinske, elektro i tehnološke, tehnoloških projekata, podloga i faza za objekte za koje odobrenje za građenje izdaje opštinski organ uprave",
        number: "PL-1062/2016",
        date: "25.10.2016.",
      },
      {
        name: "Rješenje za ispitivanje električnih instalacija do 1000 V",
        number: "24.070/311-136-85-2/17",
        date: "22.09.2017.",
      },
    ],
  },
  {
    title: "Zaštita od požara",
    icon: Flame,
    items: [
      {
        name: "Rješenje za vršenje poslova izrade elaborata zaštite od požara uz tehničku dokumentaciju za građenje objekata",
        number: "06/1-1-215-732/26",
        date: "16.04.2026.",
        //validUntil: "16.04.2031.",
        pdf: "/documents/licence/zastita-od-pozara-2026.pdf",
      },
    ],
  },
];

export default function RjesenjaILicence() {
  return (
    <>
      <Navbar />

      <main>
        {/* NASLOVNA SEKCIJA */}

        <section className={styles.hero}>
          <div className={styles.heroContainer}>
            <div className={styles.heroContent}>

              <span className={styles.heroLabel}>
                ZAEKO — STRUČNOST I POVJERENJE
              </span>

              <h1>Rješenja i licence</h1>

              <div className={styles.heroLine} />

              <p>
                Stručnost našeg preduzeća zasniva se na
                profesionalnim standardima, odgovornom
                poslovanju i stručnim ovlašćenjima za
                obavljanje djelatnosti.
              </p>

            </div>
          </div>
        </section>

        {/* SEKCIJA LICENCI */}

        <section className={styles.services}>
          <div className={styles.servicesContainer}>

            <div className={styles.servicesHeading}>
              <span className={styles.sectionLabel}>
                RJEŠENJA I OVLAŠĆENJA
              </span>

              <h2 className={styles.sectionTitle}>
                Licence i rješenja za rad
              </h2>
            </div>

            <div className={styles.servicesGrid}>
              {licenseGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <article
                    key={group.title}
                    className={styles.serviceCard}
                  >
                    <div className={styles.cardHeader}>
                      <div className={styles.cardIcon}>
                        <Icon size={28} strokeWidth={1.7} />
                      </div>

                      <h3>{group.title}</h3>
                    </div>

                    <ul className={styles.licenseList}>
                      {group.items.map((item) => (
                          <li
                            key={item.name}
                            className={styles.licenseItem}
                          >
                            <Check
                              size={19}
                              strokeWidth={2}
                              className={styles.checkIcon}
                              aria-hidden="true"
                            />

                            <div className={styles.licenseContent}>
                              <h4>{item.name}</h4>

                              <div className={styles.licenseMeta}>
                                <span>
                                  Broj: {item.number}
                                </span>

                                {item.documentNumber && (
                                  <span>
                                    Broj dokumenta: {item.documentNumber}
                                  </span>
                                )}

                                <span>
                                  Datum izdavanja: {item.date}
                                </span>

                                {item.validUntil && (
                                  <span>
                                    Važi do: {item.validUntil}
                                  </span>
                                )}
                              </div>

                              {item.details && (
                                <details className={styles.licenseDetails}>
                                  <summary>
                                    Detalji ovlašćenja
                                  </summary>

                                  <ul>
                                    {item.details.map((detail) => (
                                      <li key={detail}>
                                        {detail}
                                      </li>
                                    ))}
                                  </ul>
                                </details>
                              )}
                            </div>

                            {item.pdf && (
                              <div className={styles.licenseDocument}>
                                <a
                                  href={item.pdf}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.pdfButton}
                                  aria-label={`Pogledajte dokument: ${item.name} (PDF, novi tab)`}
                                >
                                  <FileText size={21} strokeWidth={1.7} />

                                  <span>Pogledajte dokument</span>

                                  <ExternalLink size={15} />
                                </a>

                                <span className={styles.pdfLabel}>
                                  PDF dokument
                                </span>
                              </div>
                            )}
                          </li>
                        ))}
                    </ul>
                  </article>
                );
              })}
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}