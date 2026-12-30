import React from "react";
import styles from "./Kurnool.module.css";

export default function KurnoolCTA({ onBookClick }) {
  return (
    <section className={styles.cta}>
      <div className={styles.w}>
        <div>
          <h2>Need to See a Doctor?</h2>
          <p>
            Book online in a minute, or call us and we will help you choose the right
            doctor.
          </p>
        </div>
        <div className={styles.acts}>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnO}`}
            onClick={onBookClick}
          >
            Book appointment
          </button>
          <a className={styles.btn} href="tel:+919144514459">
            <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            +91 91445 14459
          </a>
        </div>
      </div>
    </section>
  );
}
