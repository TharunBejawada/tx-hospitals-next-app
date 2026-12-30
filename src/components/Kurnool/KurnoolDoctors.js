import React, { useState } from "react";
import styles from "./Kurnool.module.css";

const FALLBACK_DOCTORS = [
  {
    name: "Dr. Venkata Pakki Reddy P.L",
    role: "Nephrologist and Renal Transplant Physician",
    shortDept: "Nephrologist",
    qualification: "MD, DM (Nephrology)",
    experience: "10+ Years",
    location: "Kurnool, Andhra Pradesh",
    image: null,
  },
  {
    name: "Dr. G.V. Krishna",
    role: "Urologist",
    shortDept: "Urologist",
    qualification: "MS, MCh",
    experience: "To be added",
    location: "Kurnool, Andhra Pradesh",
    image: null,
  },
  {
    name: "Dr. S.V. Prasad",
    role: "Orthopaedic Surgeon",
    shortDept: "Orthopaedic Surgeon",
    qualification: "MS (Ortho)",
    experience: "To be added",
    location: "Kurnool, Andhra Pradesh",
    image: null,
  },
  {
    name: "Dr. G.G. Ravindranath",
    role: "General Surgeon",
    shortDept: "General Surgeon",
    qualification: "MS (General Surgery)",
    experience: "To be added",
    location: "Kurnool, Andhra Pradesh",
    image: null,
  },
  {
    name: "Dr. T. Malakondaiah",
    role: "General Physician",
    shortDept: "General Physician",
    qualification: "MD",
    experience: "To be added",
    location: "Kurnool, Andhra Pradesh",
    image: null,
  },
  {
    name: "Dr. A.H. Praveen",
    role: "Maxillofacial Surgeon",
    shortDept: "Maxillofacial Surgeon",
    qualification: "MDS",
    experience: "To be added",
    location: "Kurnool, Andhra Pradesh",
    image: null,
  },
];

function DoctorAvatarPlaceholder() {
  return (
    <svg
      className={styles.ph}
      viewBox="0 0 168 208"
      role="img"
      aria-label="Doctor photo to be added"
    >
      <rect width="168" height="208" fill="#fbf3f5" />
      <path
        d="M14 208C14 160 42 140 84 140C126 140 154 160 154 208Z"
        fill="#fff"
        stroke="#dcb8c3"
        strokeWidth="2"
      />
      <path d="M66 118H102V146L84 166L66 146Z" fill="#dcb8c3" />
      <circle cx="84" cy="84" r="38" fill="#e8cbd4" />
      <path
        d="M62 146C58 168 60 182 70 186M106 146C110 168 108 176 104 184"
        fill="none"
        stroke="#BD385C"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle
        cx="103"
        cy="190"
        r="7"
        fill="none"
        stroke="#BD385C"
        strokeWidth="4"
      />
    </svg>
  );
}

export default function KurnoolDoctors({
  initialDoctors = [],
  onBookClick,
  heading,
  subtitle = "Meet the doctors who will care for you, and book a visit with the one you need.",
}) {
  const [expanded, setExpanded] = useState(false);

  const doctors =
    initialDoctors && initialDoctors.length > 0
      ? initialDoctors.map((doc) => ({
          name: doc.name,
          role: doc.designation || doc.department || "Specialist",
          shortDept: doc.department || doc.designation || "",
          qualification: doc.qualification || "",
          experience: doc.experience || "Experienced",
          location: "Kurnool, Andhra Pradesh",
          image: doc.image || null,
        }))
      : FALLBACK_DOCTORS;

  const handleToggle = () => {
    const next = !expanded;
    setExpanded(next);
    if (!next) {
      const el = document.getElementById("doctors");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className={`${styles.band} ${styles.w}`} id="doctors">
      <div className={styles.head}>
        <h2>
          {heading || (
            <>
              Top Specialists at <em>TX Hospitals Kurnool</em>
            </>
          )}
        </h2>
        <p>{subtitle}</p>
      </div>

      <ul
        id="kurnool-docs"
        className={`${styles.docs} ${!expanded ? styles.docsClosed : ""}`}
      >
        {doctors.map((doc) => {
          const selectLabel = doc.shortDept
            ? `${doc.name} – ${doc.shortDept}`
            : doc.name;
          return (
            <li key={doc.name}>
              <div className={styles.fr}>
                {doc.image ? (
                  <img src={doc.image} alt={doc.name} loading="lazy" />
                ) : (
                  <DoctorAvatarPlaceholder />
                )}
              </div>
              <div className={styles.bd}>
                <h3>{doc.name}</h3>
                <p className={styles.docsRo}>{doc.role}</p>
                {doc.qualification && (
                  <p className={styles.docsQ}>{doc.qualification}</p>
                )}
                <ul>
                  <li>
                    <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                      <circle cx="12" cy="8" r="6" />
                    </svg>
                    <span>
                      Experience: <b>{doc.experience}</b>
                    </span>
                  </li>
                  <li>
                    <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{doc.location}</span>
                  </li>
                </ul>
                <div className={styles.bt}>
                  <button
                    type="button"
                    className={styles.btn}
                    onClick={onBookClick}
                  >
                    <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 2v4" />
                      <path d="M16 2v4" />
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <path d="M3 10h18" />
                      <path d="M8 14h.01" />
                      <path d="M12 14h.01" />
                      <path d="M16 14h.01" />
                      <path d="M8 18h.01" />
                      <path d="M12 18h.01" />
                      <path d="M16 18h.01" />
                    </svg>
                    Book Now
                  </button>
                  <a
                    className={`${styles.btn} ${styles.btnO}`}
                    href="tel:+919144514459"
                    aria-label={`Call to book ${doc.name}`}
                  >
                    <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Call
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {doctors.length > 3 && (
        <div className={styles.more}>
          <button
            type="button"
            className={styles.btn}
            aria-expanded={expanded}
            aria-controls="kurnool-docs"
            onClick={handleToggle}
          >
            {expanded ? "View Less" : "View More"}
          </button>
        </div>
      )}
    </section>
  );
}
