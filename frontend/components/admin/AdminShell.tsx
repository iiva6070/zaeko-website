
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  Leaf,
  LayoutDashboard,
  Newspaper,
  FileCheck,
  Images,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  UserRound,
  LoaderCircle,
} from "lucide-react";

import { authClient } from "../../lib/auth-client";
import styles from "./AdminShell.module.css";

const navigation = [
  {
    name: "Kontrolna tabla",
    href: "/admin",
    icon: LayoutDashboard,
    available: true,
  },
  {
    name: "Novosti",
    href: "/admin/novosti",
    icon: Newspaper,
    available: false,
  },
  {
    name: "Rješenja i licence",
    href: "/admin/licence",
    icon: FileCheck,
    available: false,
  },
  {
    name: "Galerija",
    href: "/admin/galerija",
    icon: Images,
    available: false,
  },
  {
    name: "Kontakt upiti",
    href: "/admin/upiti",
    icon: Mail,
    available: false,
  },
  {
    name: "Podešavanja",
    href: "/admin/podesavanja",
    icon: Settings,
    available: false,
  },
];

type AdminShellProps = {
  children: ReactNode;
  user: {
    name: string;
    email: string;
  };
};

export function AdminShell({
  children,
  user,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  function isActive(href: string) {
    if (href === "/admin") {
      return pathname === href;
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  const currentPage =
    navigation.find((item) => isActive(item.href))?.name ??
    "Administracija";

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const result = await authClient.signOut();

      if (result.error) {
        setLogoutError("Odjava nije uspjela.");
        return;
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setLogoutError(
        "Došlo je do greške prilikom odjave."
      );
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className={styles.adminLayout}>
      {mobileMenuOpen && (
        <button
          type="button"
          className={styles.overlay}
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Zatvori navigaciju"
        />
      )}

      <aside
        id="admin-sidebar"
        className={`${styles.sidebar} ${
          mobileMenuOpen ? styles.sidebarOpen : ""
        }`}
      >
        <div className={styles.sidebarTop}>
          <Link
            href="/admin"
            className={styles.logo}
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className={styles.logoIcon}>
              <Leaf size={28} strokeWidth={1.7} />
            </div>

            <div>
              <strong>ZAEKO</strong>
              <span>Administratorski portal</span>
            </div>
          </Link>

          <button
            type="button"
            className={styles.closeMenu}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Zatvori meni"
          >
            <X size={23} />
          </button>
        </div>

        <div className={styles.navigationSection}>
          <span className={styles.navigationLabel}>
            GLAVNI MENI
          </span>

          <nav className={styles.navigation}>
            {navigation.map((item) => {
              const Icon = item.icon;

              if (!item.available) {
                return (
                  <span
                    key={item.href}
                    className={styles.disabledLink}
                    aria-disabled="true"
                    title="Sekcija je u pripremi"
                  >
                    <Icon size={20} />
                    <span>{item.name}</span>
                  </span>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${
                    isActive(item.href)
                      ? styles.activeLink
                      : ""
                  }`}
                  aria-current={
                    isActive(item.href) ? "page" : undefined
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>

                  {isActive(item.href) && (
                    <ChevronRight
                      size={16}
                      className={styles.activeArrow}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={styles.sidebarBottom}>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.websiteLink}
          >
            <ExternalLink size={19} />
            Pogledajte sajt
          </Link>

          <div className={styles.sidebarDivider} />

          <button
            type="button"
            className={styles.logoutButton}
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? (
              <LoaderCircle
                size={20}
                className={styles.spinner}
              />
            ) : (
              <LogOut size={20} />
            )}

            {loggingOut ? "Odjavljivanje..." : "Odjavite se"}
          </button>

          {logoutError && (
            <p className={styles.logoutError} role="alert">
              {logoutError}
            </p>
          )}

          <p className={styles.sidebarCopyright}>
            © {new Date().getFullYear()} ZAEKO
          </p>
        </div>
      </aside>

      <div className={styles.mainArea}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Otvori navigaciju"
              aria-expanded={mobileMenuOpen}
              aria-controls="admin-sidebar"
            >
              <Menu size={25} />
            </button>

            <div className={styles.breadcrumb}>
              <span>Administracija</span>
              <ChevronRight size={15} />
              <strong>{currentPage}</strong>
            </div>
          </div>

          <div className={styles.userProfile}>
            <div className={styles.avatar}>
              <UserRound size={22} />
            </div>

            <div className={styles.userInfo}>
              <strong>{user.name}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <main className={styles.mainContent}>
          {children}
        </main>
      </div>
    </div>
  );
}
