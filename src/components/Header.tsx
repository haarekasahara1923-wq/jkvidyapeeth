"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import styles from "./Header.module.css";
import { BRANCHES, SCHOOL_NAME } from "@/lib/branches";

interface HeaderProps {
  phone?: string;
  schoolName?: string;
  logoUrl?: string;
}

export default function Header({
  phone = "+918962678915",
  schoolName = SCHOOL_NAME,
  logoUrl,
}: HeaderProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBranchMenuOpen, setIsBranchMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    setIsBranchMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsBranchMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logoContainer} onClick={closeMenu}>
        <img
          src={logoUrl || "/images/logo.jpg"}
          alt={`${schoolName} Logo`}
          style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover" }}
        />
        <div className={styles.schoolName}>{schoolName}</div>
      </Link>

      <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ""}`}>
        {navLinks.slice(0, 2).map((link) => (
          <Link
            key={link.path}
            href={link.path}
            onClick={closeMenu}
            className={`${styles.navLink} ${pathname === link.path ? styles.active : ""}`}
          >
            {link.name}
          </Link>
        ))}

        <div className={styles.branchDropdownWrap} ref={dropdownRef}>
          <button
            type="button"
            className={styles.branchTrigger}
            onClick={() => setIsBranchMenuOpen((prev) => !prev)}
            aria-expanded={isBranchMenuOpen}
          >
            Our Branches <span>{isBranchMenuOpen ? "▴" : "▾"}</span>
          </button>

          {isBranchMenuOpen && (
            <div className={styles.branchMenu}>
              {BRANCHES.map((branch) => (
                <Link
                  key={branch.id}
                  href={`/gallery?branch=${branch.id}`}
                  className={styles.branchItem}
                  onClick={closeMenu}
                >
                  <span className={styles.branchItemTitle}>{branch.name}</span>
                  <span className={styles.branchItemSub}>{branch.address}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/contact"
          onClick={closeMenu}
          className={`${styles.navLink} ${pathname === "/contact" ? styles.active : ""}`}
        >
          Contact Us
        </Link>
      </nav>

      <div className={styles.headerRight}>
        <a href={`tel:${phone}`} className={styles.callButton}>
          📞 <span className={styles.callText}>Call Now</span>
        </a>
        <button
          className={styles.hamburger}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
