import React from "react";
import dynamic from "next/dynamic";
import FAQSchema from "@/utils/FAQSchema";
import { openBranchInGoogleMaps } from "@/utils/branchLocationData";
import styles from "./Kurnool.module.css";

const MapClient = dynamic(() => import("@/components/ContactUs/MapClient"), {
  ssr: false,
});

const MAP_COORDS = [15.8247, 78.04122];
const MAP_NAME = "TX Hospitals, Kurnool, Andhra Pradesh";
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/wJBLCFVVE7BVBcdf6?g_st=iw";

const DEFAULT_FAQS = [
  {
    q: "How do I book an appointment at TX Hospitals, Kurnool?",
    a: "Use the booking form on this page, call or WhatsApp +91 91445 14459, or visit the reception desk.",
  },
  {
    q: "Can I consult a specialist directly?",
    a: "Yes. You can book directly with a specialist for your health problem. You do not need to see a general physician first.",
  },
  {
    q: "How do I know which doctor to see?",
    a: "Call us and tell us your symptoms, and our team will guide you to the right department. You can also start with a General Medicine doctor.",
  },
  {
    q: "Is emergency care open at night?",
    a: "Yes. Emergency care is available 24 hours a day, every day. For an ambulance, you can also dial 108.",
  },
  {
    q: "Which departments are available in Kurnool?",
    a: "Kidney and liver transplant, cardiology, neurosurgery, orthopaedics, gastroenterology, gynaecology, paediatrics, general medicine and more. See Our Specialties on this page for the full list.",
  },
  {
    q: "Can I get scans and lab tests in the same hospital?",
    a: "Yes. Scans and lab tests are done at the hospital. Some tests need fasting, so please ask when you book.",
  },
  {
    q: "Can I get a second opinion?",
    a: "Yes. Choose Second Opinion in the booking form and bring your earlier reports, scans and prescriptions.",
  },
  {
    q: "Can I use insurance or a government scheme?",
    a: "Cover depends on your insurer, policy and treatment. Please call before your visit so we can confirm what is accepted at Kurnool.",
  },
  {
    q: "What should I bring for my visit?",
    a: "Bring earlier reports and scans, a list of your medicines, a photo ID and your insurance card.",
  },
  {
    q: "Who can donate a kidney or part of the liver?",
    a: "In India, living donors are usually close relatives, such as a parent, child, brother, sister, grandparent, grandchild or spouse. Other donors need approval from an authorisation committee. Every donor has a full health check first.",
  },
];

export default function KurnoolFAQ({
  faqs = DEFAULT_FAQS,
  faqSubtitle = "Quick answers to help you plan your visit.",
  contactSubtitle = "Visit us in Kurnool, or call before you come and we will guide you.",
}) {
  const handleGetDirections = () => {
    if (typeof window !== "undefined") {
      window.open(GOOGLE_MAPS_LINK, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className={`${styles.band} ${styles.w} ${styles.faq}`} id="visit">
      <FAQSchema faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
      <div>
        <h2>
          Frequently Asked <em>Questions</em>
        </h2>
        <p className={styles.sh} style={{ marginBottom: "22px" }}>
          {faqSubtitle}
        </p>

        {faqs.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>

      <div className={styles.addr} id="contact">
        <h2>
          Find <em>Us</em>
        </h2>
        <p className={styles.sh}>{contactSubtitle}</p>

        <div className={styles.map}>
          <MapClient coords={MAP_COORDS} name={MAP_NAME} />
        </div>

        <ul>
          <li>
            <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>TX Hospitals, 46/67, Budhawarpeta, Kurnool, Andhra Pradesh 518002</span>
          </li>
          <li>
            <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>
              <a href="tel:+919144514459">+91 91445 14459</a>
            </span>
          </li>
          <li>
            <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Emergency open 24/7</span>
          </li>
        </ul>

        <div className={styles.acts}>
          <button
            type="button"
            className={styles.btn}
            onClick={handleGetDirections}
          >
            Get directions
          </button>
          <a
            className={`${styles.btn} ${styles.btnO}`}
            href="https://wa.me/919144514459"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
