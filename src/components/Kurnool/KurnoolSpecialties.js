import React, { useState } from "react";
import styles from "./Kurnool.module.css";

const SPECIALTIES = [
  {
    name: "Kidney Transplant",
    filled: true,
    icon: (
      <>
        <path d="M10 3C5.500 3 3.500 7 4 11.500C4.600 17 7.500 21 11 20.500C14 20 13.800 17 12.600 15C11.600 13.200 12 12 13.300 10.500C15.800 7.500 14 3 10 3Z" />
        <path fill="none" d="M13 12.500C16.500 12.500 17.500 15 18 21" />
      </>
    ),
  },
  {
    name: "Liver Transplant",
    filled: true,
    icon: (
      <>
        <path d="M2.500 11C2.500 7 6 5 11 5C15.500 5 19.500 5 21.300 6.500C22.300 7.600 21.500 9 20 9.500C17 10.500 15 11.300 13 13C10.500 15.300 8 17.500 5.500 17C3.300 16.500 2.500 14 2.500 11Z" />
        <path fill="none" d="M13 13C12.500 10 12.700 7.500 13.500 5" />
      </>
    ),
  },
  {
    name: "Nephrology",
    filled: true,
    icon: (
      <>
        <path d="M6 3C3 3 1.800 5.500 2.200 8.300C2.600 11 4.300 12.800 6.300 12.300C8 11.900 7.700 10.200 7.100 9.200C6.600 8.300 6.900 7.500 7.600 6.700C8.900 5.100 8 3 6 3Z" />
        <path d="M18 3C21 3 22.200 5.500 21.800 8.300C21.400 11 19.700 12.800 17.700 12.300C16 11.900 16.300 10.200 16.900 9.200C17.400 8.300 17.100 7.500 16.400 6.700C15.100 5.100 16 3 18 3Z" />
        <path fill="none" d="M7.300 8.500C10 9 10.500 12 10.800 16.500M16.700 8.500C14 9 13.500 12 13.200 16.500" />
        <path d="M9.300 17.500C9.300 16.500 14.700 16.500 14.700 17.500C14.700 19.500 13.500 21.500 12 21.500C10.500 21.500 9.300 19.500 9.300 17.500Z" />
      </>
    ),
  },
  {
    name: "Cardiology",
    filled: true,
    icon: (
      <>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
      </>
    ),
  },
  {
    name: "Neurosurgery",
    filled: true,
    icon: (
      <>
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
        <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
        <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
        <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
        <path d="M6 18a4 4 0 0 1-1.967-.516" />
        <path d="M19.967 17.484A4 4 0 0 1 18 18" />
      </>
    ),
  },
  {
    name: "Orthopaedics",
    filled: true,
    icon: (
      <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
    ),
  },
  {
    name: "Gastroenterology",
    filled: true,
    icon: (
      <>
        <path d="M9 2.500V7C9 9 7.500 10 6 11.500C3.500 14 3 18 5.500 20.200C8.500 22.800 13.500 21.500 16.500 18.500C19.500 15.500 21 11.500 20 8C19.300 5.500 16.500 4.500 14.500 6C13.500 6.700 13 7.500 13 6.500V2.500" />
        <path fill="none" d="M5.200 20C4 20.500 3 21 2.500 22" />
      </>
    ),
  },
  {
    name: "Obstetrics & Gynaecology",
    filled: true,
    icon: (
      <>
        <circle cx="10" cy="4.500" r="2.500" />
        <path d="M8.500 9C6.500 11 6 14 6.500 17V22H13V18.500C16.500 18.500 18 16.500 17.500 14.300C17 12 14.500 11.500 13 10.500C12 9.500 10 8 8.500 9Z" />
      </>
    ),
  },
  {
    name: "Paediatrics",
    filled: true,
    icon: (
      <>
        <path d="M9 12h.01" />
        <path d="M15 12h.01" />
        <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
        <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
      </>
    ),
  },
  {
    name: "General & Internal Medicine",
    filled: false,
    icon: (
      <>
        <path d="M11 2v2" />
        <path d="M5 2v2" />
        <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
        <path d="M8 15a6 6 0 0 0 12 0v-3" />
        <circle cx="20" cy="10" r="2" />
      </>
    ),
  },
  {
    name: "Urology",
    filled: true,
    icon: (
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    ),
  },
  {
    name: "Cardiothoracic & Cardiac Surgery",
    filled: true,
    icon: (
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    ),
  },
  {
    name: "Pulmonology, Chest & Allergy",
    filled: false,
    icon: (
      <>
        <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
        <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
        <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
      </>
    ),
  },
  {
    name: "Surgical Gastroenterology",
    filled: true,
    icon: (
      <>
        <circle cx="6" cy="6" r="3" />
        <path d="M8.12 8.12 12 12" />
        <path d="M20 4 8.12 15.88" />
        <circle cx="6" cy="18" r="3" />
        <path d="M14.8 14.8 20 20" />
      </>
    ),
  },
  {
    name: "Paediatric Surgery",
    filled: true,
    icon: (
      <>
        <path d="M10 10.01h.01" />
        <path d="M10 14.01h.01" />
        <path d="M14 10.01h.01" />
        <path d="M14 14.01h.01" />
        <path d="M18 6v11.5" />
        <path d="M6 6v12" />
        <rect x="2" y="6" width="20" height="12" rx="2" />
      </>
    ),
  },
  {
    name: "General Surgery",
    filled: true,
    icon: (
      <>
        <path d="m18 2 4 4" />
        <path d="m17 7 3-3" />
        <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
        <path d="m9 11 4 4" />
        <path d="m5 19-3 3" />
        <path d="m14 4 6 6" />
      </>
    ),
  },
  {
    name: "Critical Care",
    filled: false,
    icon: (
      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
    ),
  },
  {
    name: "ENT",
    filled: false,
    icon: (
      <>
        <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
        <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
      </>
    ),
  },
  {
    name: "Ophthalmology",
    filled: true,
    icon: (
      <>
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    name: "Dentistry",
    filled: true,
    icon: (
      <path d="M12 5C10 3.500 7.500 2.800 5.800 4C3.500 5.700 3.800 9 5 11.500C6 13.500 6 16 6.500 18.500C7 21 9 21.800 9.600 19C10 17 10.300 14.500 12 14.500C13.700 14.500 14 17 14.400 19C15 21.800 17 21 17.500 18.500C18 16 18 13.500 19 11.500C20.200 9 20.500 5.700 18.200 4C16.500 2.800 14 3.500 12 5Z" />
    ),
  },
  {
    name: "Maxillofacial Surgery",
    filled: false,
    icon: (
      <>
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path d="M9 9h.01" />
        <path d="M15 9h.01" />
      </>
    ),
  },
  {
    name: "Plastic & Cosmetic Surgery",
    filled: true,
    icon: (
      <>
        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        <path d="M20 3v4" />
        <path d="M22 5h-4" />
        <path d="M4 17v2" />
        <path d="M5 18H3" />
      </>
    ),
  },
  {
    name: "Physiotherapy",
    filled: true,
    icon: (
      <>
        <path d="M14.4 14.4 9.6 9.6" />
        <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
        <path d="m21.5 21.5-1.4-1.4" />
        <path d="M3.9 3.9 2.5 2.5" />
        <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
      </>
    ),
  },
  {
    name: "Radiology",
    filled: false,
    icon: (
      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M12 6.500V17.500M7.500 9.500C9 8.200 15 8.200 16.500 9.500M7.500 13C9 11.700 15 11.700 16.500 13M8.500 16.300C10 15.200 14 15.200 15.500 16.300" />
    ),
  },
];

export default function KurnoolSpecialties({ onSelectSpecialty }) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    const next = !expanded;
    setExpanded(next);
    if (!next) {
      const el = document.getElementById("specialities");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className={`${styles.band} ${styles.specialitiesSection}`}
      id="specialities"
    >
      <div className={styles.w}>
        <div className={styles.head}>
          <h2>Our Specialties</h2>
          <p className={styles.sub}>
            Expert Care Across <em>Major Medical Departments</em>
          </p>
          <p>
            From a routine check-up to complex surgery, find the right department and
            book your visit.
          </p>
        </div>

        <ul
          id="kurnool-cards"
          className={`${styles.cards} ${!expanded ? styles.cardsClosed : ""}`}
        >
          {SPECIALTIES.map((spec) => (
            <li key={spec.name}>
              <button type="button" onClick={() => onSelectSpecialty(spec.name)}>
                <i>
                  <svg
                    className={`${styles.i} ${spec.filled ? styles.f : ""}`}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    {spec.icon}
                  </svg>
                </i>
                <span>
                  <b>{spec.name}</b>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.more}>
          <button
            type="button"
            className={styles.btn}
            aria-expanded={expanded}
            aria-controls="kurnool-cards"
            onClick={handleToggle}
          >
            {expanded ? "View Less" : "View More"}
          </button>
        </div>
      </div>
    </section>
  );
}
