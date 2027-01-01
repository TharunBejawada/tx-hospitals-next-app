import React from "react";
import Link from "next/link";
import styles from "./Kurnool.module.css";

function FallbackSpecIcon() {
  return (
    <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 2v2" />
      <path d="M5 2v2" />
      <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M8 15a6 6 0 0 0 12 0v-3" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}

export default function KurnoolSpecialties({
  initialSpecialities = [],
  onSelectSpecialty,
}) {
  const handleCardClick = (spec) => {
    if (spec.LandingPageUrl) {
      const target = spec.LandingPageUrl.startsWith("/")
        ? spec.LandingPageUrl
        : `/${spec.LandingPageUrl}`;
      window.open(target, "_blank", "noopener,noreferrer");
      return;
    }
    if (onSelectSpecialty) {
      onSelectSpecialty(spec.SpecialityName);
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

        {initialSpecialities.length === 0 ? (
          <p style={{ textAlign: "center", color: "var(--soft)", paddingBlock: "20px" }}>
            No specialities available right now.
          </p>
        ) : (
          <>
            <ul
              id="kurnool-cards"
              className={`${styles.cards} ${styles.cardsClosed}`}
            >
              {initialSpecialities.map((spec) => (
                <li key={spec.SpecialityName}>
                  <button type="button" onClick={() => handleCardClick(spec)}>
                    <i className={spec.IconUrl ? styles.iconImgWrap : ""}>
                      {spec.IconUrl ? (
                        <img
                          src={spec.IconUrl}
                          alt={spec.SpecialityName}
                          loading="lazy"
                        />
                      ) : (
                        <FallbackSpecIcon />
                      )}
                    </i>
                    <span>
                      <b>{spec.SpecialityName}</b>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className={styles.more}>
              <Link
                href="/india/andhra-pradesh/kurnool/specialties/"
                className={styles.btn}
              >
                View More
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
