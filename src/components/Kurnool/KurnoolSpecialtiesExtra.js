import React from "react";
import baseStyles from "./Kurnool.module.css";
import specStyles from "./KurnoolSpecialtiesPage.module.css";

export function KurnoolVisitSteps() {
  return (
    <section
      className={`${baseStyles.band} ${specStyles.stepsSection}`}
      id="steps"
    >
      <div className={baseStyles.w}>
        <div className={baseStyles.head}>
          <h2>
            How Your <em>Visit Works</em>
          </h2>
          <p>
            We keep your hospital visit simple, so you always know what comes next.
            Here is what to expect, from booking your appointment to starting
            treatment and coming back for follow-up care.
          </p>
        </div>

        <ul className={specStyles.st}>
          <li>
            <i>
              <svg className={specStyles.stIcon} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
                <path d="m9 16 2 2 4-4" />
              </svg>
            </i>
            <h3>Book your visit</h3>
            <p>Book online, by phone or on WhatsApp.</p>
          </li>
          <li>
            <i>
              <svg className={specStyles.stIcon} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 2v2" />
                <path d="M5 2v2" />
                <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                <path d="M8 15a6 6 0 0 0 12 0v-3" />
                <circle cx="20" cy="10" r="2" />
              </svg>
            </i>
            <h3>Meet the specialist</h3>
            <p>Share your problem and bring any old reports.</p>
          </li>
          <li>
            <i>
              <svg className={specStyles.stIcon} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 18h8" />
                <path d="M3 22h18" />
                <path d="M14 22a7 7 0 1 0 0-14h-1" />
                <path d="M9 14h2" />
                <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
                <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
              </svg>
            </i>
            <h3>Get your tests</h3>
            <p>If needed, the doctor will ask for scans or lab tests.</p>
          </li>
          <li>
            <i>
              <svg className={specStyles.stIcon} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
              </svg>
            </i>
            <h3>Start treatment</h3>
            <p>Your doctor explains the plan and your follow-up visits.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function KurnoolSecondOpinion({ onBookClick }) {
  return (
    <section className={baseStyles.band} id="second-opinion">
      <div className={`${baseStyles.w} ${specStyles.so}`}>
        <div>
          <h2>
            Second Opinion <em>Support</em>
          </h2>
          <p>
            A big treatment decision can feel confusing, and it is normal to want
            another doctor’s view. Our specialists go through your diagnosis, reports
            and scans, and explain your options in simple words.
          </p>
          <p>
            A second opinion is useful before surgery, a transplant or any long-term
            treatment. It can confirm your current plan or show you other choices.
          </p>
          <p>
            Bring your reports, scans and prescriptions, even if they are from
            another hospital. You can take your time and decide with your family.
          </p>
          <div className={baseStyles.acts}>
            <button type="button" className={baseStyles.btn} onClick={onBookClick}>
              Request Second Opinion
            </button>
          </div>
        </div>
        <img
          src="/assets/Kurnool/specialties/second-opinion.jpeg"
          width={717}
          height={507}
          loading="lazy"
          alt="Doctor examining a patient's arm during a consultation"
        />
      </div>
    </section>
  );
}

export function KurnoolEmergencyBanner() {
  return (
    <section id="emergency" className={specStyles.emg}>
      <div className={`${baseStyles.w} ${specStyles.emgWrap}`}>
        <div className={specStyles.emgText}>
          <h2>Is it an emergency?</h2>
          <p>
            For sudden chest pain, stroke signs, a serious injury or trouble
            breathing, come straight to the hospital. Do not wait for an appointment.
            Our emergency team is here day and night.
          </p>
        </div>
        <div className={baseStyles.acts} style={{ margin: 0 }}>
          <a className={`${baseStyles.btn} ${baseStyles.btnO}`} href="tel:+919144514459">
            <svg className={baseStyles.i} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            +91 91445 14459
          </a>
        </div>
      </div>
    </section>
  );
}
