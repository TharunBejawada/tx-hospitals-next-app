import React from "react";
import styles from "./Kurnool.module.css";

const REASONS = [
  {
    title: "Expert specialists:",
    text: "Qualified, experienced doctors who examine you, explain the problem and choose the right treatment.",
  },
  {
    title: "Kidney and liver transplant care:",
    text: "One team supports both patient and donor, from the first tests to long-term follow-up.",
  },
  {
    title: "24/7 emergency care:",
    text: "Emergency help is available day and night, every day of the year.",
  },
  {
    title: "Critical care support:",
    text: "Close monitoring for serious illness and for recovery after major surgery.",
  },
  {
    title: "Multispeciality team:",
    text: "Heart, brain, bone, kidney and digestive specialists plan your treatment together.",
  },
  {
    title: "Tests to treatment in one place:",
    text: "Scans, lab tests, surgery and physiotherapy in the same hospital.",
  },
  {
    title: "Expert second opinion:",
    text: "Bring your earlier reports and get a fresh review before you decide on treatment.",
  },
  {
    title: "Clear guidance at every step:",
    text: "Your condition, options and recovery explained in simple words.",
  },
];

export default function KurnoolWhyChoose() {
  return (
    <section className={`${styles.band} ${styles.whySection}`} id="why">
      <div className={styles.w}>
        <h2>Why Choose TX Hospitals, Kurnool?</h2>
        <p className={styles.whyIn}>
          Good treatment starts with the right diagnosis, careful planning and support
          until you recover. That is what our team in Kurnool works towards for every
          patient.
        </p>
        <p className={styles.whyIn}>
          For patients searching for the{" "}
          <b>Best Multispeciality Hospitals in Kurnool</b>, TX Hospitals brings
          specialist doctors, emergency care and transplant care together under one
          roof.
        </p>
        <ul className={styles.whyList}>
          {REASONS.map((item) => (
            <li key={item.title}>
              <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 11 3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              <span>
                <b>{item.title}</b> {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
