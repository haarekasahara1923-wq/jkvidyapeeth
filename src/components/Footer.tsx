"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import styles from "./Footer.module.css";
import { BRANCHES, SCHOOL_ADDRESS, SCHOOL_NAME, SCHOOL_TAGLINE } from "@/lib/branches";

interface FooterProps {
  schoolName?: string;
  tagline?: string;
  address?: string;
  phone?: string;
  email?: string;
  logoUrl?: string;
}

export default function Footer({
  schoolName = SCHOOL_NAME,
  tagline = SCHOOL_TAGLINE,
  address = SCHOOL_ADDRESS,
  phone = "+918962678915",
  email = "maasaraswatigyanmandir@gmail.com",
  logoUrl,
}: FooterProps) {
  const [branchOpen, setBranchOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setBranchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "15px" }}>
            <img
              src={logoUrl || "/images/logo.jpg"}
              alt={`${schoolName} Logo`}
              style={{ width: "50px", height: "50px", borderRadius: "50%", objectFit: "cover" }}
            />
            <h3 className={styles.footerTitle} style={{ margin: 0 }}>{schoolName}</h3>
          </div>
          <p className={styles.footerText}>{tagline}</p>
        </div>

        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>Quick Links</h3>
          <ul className={styles.footerLinks}>
            <li><Link href="/about" className={styles.footerLink}>About Us</Link></li>
            <li className={styles.branchDropdownWrap} ref={dropdownRef}>
              <button
                type="button"
                className={styles.branchTrigger}
                onClick={() => setBranchOpen((prev) => !prev)}
                aria-expanded={branchOpen}
              >
                Our Branches <span>{branchOpen ? "▴" : "▾"}</span>
              </button>
              {branchOpen && (
                <div className={styles.branchMenu}>
                  {BRANCHES.map((branch) => (
                    <Link
                      key={branch.id}
                      href={`/gallery?branch=${branch.id}`}
                      className={styles.branchMenuLink}
                      onClick={() => setBranchOpen(false)}
                    >
                      <span>{branch.name}</span>
                      <span className={styles.branchMenuSub}>{branch.address}</span>
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li><Link href="/contact" className={styles.footerLink}>Contact Us</Link></li>
            <li><Link href="/admin/login" className={styles.footerLink}>Admin Login</Link></li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>Contact &amp; Branches</h3>
          <p className={styles.footerText}>
            📍 {address}<br />
            🏫 Branch 1: Khaniyadhana, Shivpuri (MP)<br />
            🏫 Branch 2: Redi Chauraha, Shivpuri (MP)<br />
            📞 {phone}<br />
            ✉️ {email}
          </p>
        </div>
      </div>

      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} {schoolName}. All rights reserved.
      </div>
    </footer>
  );
}
