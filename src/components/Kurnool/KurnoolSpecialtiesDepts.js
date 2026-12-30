import React, { useState } from "react";
import baseStyles from "./Kurnool.module.css";
import specStyles from "./KurnoolSpecialtiesPage.module.css";

const DEPARTMENT_CARDS = [
  "Kidney Transplant",
  "Liver Transplant",
  "Nephrology",
  "Urology",
  "Cardiology",
  "Neurosurgery",
  "Orthopaedics",
  "Gastroenterology",
  "Obstetrics & Gynaecology",
  "Paediatrics",
  "General & Internal Medicine",
  "General Surgery",
  "Cardiothoracic & Cardiac Surgery",
  "Pulmonology, Chest & Allergy",
  "Surgical Gastroenterology",
  "Ophthalmology",
  "ENT",
  "Dentistry",
  "Maxillofacial Surgery",
  "Plastic & Cosmetic Surgery",
  "Physiotherapy",
  "Paediatric Surgery",
  "Critical Care",
  "Radiology",
];

export default function KurnoolSpecialtiesDepts({ onBookClick }) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    const next = !expanded;
    setExpanded(next);
    if (!next) {
      const el = document.getElementById("find");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className={`${baseStyles.band} ${specStyles.deptsSection}`} id="find">
      <div className={baseStyles.w}>
        <div className={baseStyles.head}>
          <h2>
            Our <em>Departments</em>
          </h2>
          <p>
            From everyday health problems to kidney and liver transplant, our
            specialists care for patients of every age. Choose a department below to
            book your visit at TX Hospitals, Kurnool today.
          </p>
        </div>

        <ul
          id="kurnool-depts"
          className={`${specStyles.depts} ${!expanded ? specStyles.deptsClosed : ""}`}
        >
          {DEPARTMENT_CARDS.map((dept, idx) => (
            <li key={dept}>
              <button type="button" onClick={onBookClick}>
                <img
                  src={`/assets/Kurnool/specialties/spec-${idx + 1}.webp`}
                  width={560}
                  height={448}
                  loading="lazy"
                  alt={dept}
                />
                <span>
                  <b>{dept}</b>
                  <i>
                    <svg
                      className={specStyles.deptArrow}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </i>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className={baseStyles.more}>
          <button
            type="button"
            className={baseStyles.btn}
            aria-expanded={expanded}
            aria-controls="kurnool-depts"
            onClick={handleToggle}
          >
            {expanded ? "View Less" : "View More"}
          </button>
        </div>
      </div>
    </section>
  );
}
