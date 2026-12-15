
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getAdminSession } from "../../../../../lib/require-admin";
import { NewsForm } from "../../../../../components/admin/NewsForm";

import styles from "../page.module.css";

export default async function CreateNewsPage() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className={styles.newsPage}>
      <Link
        href="/admin/novosti"
        className={styles.backLink}
      >
        <ArrowLeft size={18} />
        Nazad na novosti
      </Link>

      <section className={styles.pageHeading}>
        <h1>Nova objava</h1>

        <p>
          Kreirajte novu vijest ili obavještenje
          za vaš sajt.
        </p>
      </section>

      <NewsForm />
    </div>
  );
}
