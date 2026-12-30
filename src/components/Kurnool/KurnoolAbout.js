import React from "react";
import styles from "./Kurnool.module.css";

export default function KurnoolAbout({ onBookClick }) {
  return (
    <section className={`${styles.band} ${styles.w}`} id="about">
      <div className={styles.about}>
        <img
          src="/assets/Kurnool/about.jpg"
          width={958}
          height={502}
          alt="Doctor greeting a patient and his family at the hospital reception"
          loading="lazy"
        />
        <div>
          <h2>
            Welcome to{" "}
            <em>
              TX Hospitals,{" "}
              <span style={{ display: "inline-block" }}>Kurnool, Andhra Pradesh</span>
            </em>
          </h2>
          <p>
            Good healthcare should be close to home. At TX Hospitals, Kurnool, we bring
            experienced doctors, modern facilities and patient-first care to families in
            and around Kurnool.
          </p>
          <p>
            From doctor consultations, scans and health checkups to surgery and 24/7
            emergency care, you get multispeciality treatment under one roof. Our main
            focus is kidney and liver transplant care, with support for both patients and
            donors.
          </p>
          <p>
            Whether it is a sudden illness, a planned operation or a regular checkup, our
            team is here to guide you. We also welcome patients from Nandyal, Adoni,
            Yemmiganur, Dhone and nearby areas.
          </p>
          <div className={styles.acts}>
            <button type="button" className={styles.btn} onClick={onBookClick}>
              Book appointment
            </button>
            <a className={`${styles.btn} ${styles.btnO}`} href="#visit">
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
