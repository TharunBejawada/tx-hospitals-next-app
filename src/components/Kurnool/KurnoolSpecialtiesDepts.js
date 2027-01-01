import React, { useState } from "react";
import baseStyles from "./Kurnool.module.css";
import specStyles from "./KurnoolSpecialtiesPage.module.css";

export default function KurnoolSpecialtiesDepts({
  initialSpecialities = [],
  onBookClick,
}) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    const next = !expanded;
    setExpanded(next);
    if (!next) {
      const el = document.getElementById("find");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDeptClick = (spec) => {
    if (spec.LandingPageUrl) {
      const target = spec.LandingPageUrl.startsWith("/")
        ? spec.LandingPageUrl
        : `/${spec.LandingPageUrl}`;
      window.open(target, "_blank", "noopener,noreferrer");
      return;
    }
    if (onBookClick) {
      onBookClick();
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

        {initialSpecialities.length === 0 ? (
          <p style={{ textAlign: "center", color: "var(--soft)", paddingBlock: "20px" }}>
            No departments available right now.
          </p>
        ) : (
          <>
            <ul
              id="kurnool-depts"
              className={`${specStyles.depts} ${
                !expanded ? specStyles.deptsClosed : ""
              }`}
            >
              {initialSpecialities.map((spec) => (
                <li key={spec.SpecialityName}>
                  <button type="button" onClick={() => handleDeptClick(spec)}>
                    <div className={specStyles.deptMedia}>
                      {spec.IconUrl ? (
                        <img
                          src={spec.IconUrl}
                          loading="lazy"
                          alt={spec.SpecialityName}
                        />
                      ) : (
                        <div className={specStyles.deptFallbackIcon}>
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M11 2v2" />
                            <path d="M5 2v2" />
                            <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                            <path d="M8 15a6 6 0 0 0 12 0v-3" />
                            <circle cx="20" cy="10" r="2" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <span>
                      <b>{spec.SpecialityName}</b>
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

            {initialSpecialities.length > 8 && (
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
            )}
          </>
        )}
      </div>
    </section>
  );
}
