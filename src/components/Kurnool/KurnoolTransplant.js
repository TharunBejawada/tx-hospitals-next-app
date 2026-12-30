import React from "react";
import styles from "./Kurnool.module.css";

export default function KurnoolTransplant({ onBookClick }) {
  return (
    <section className={`${styles.tx} ${styles.band}`} id="transplant">
      <div className={styles.w}>
        <img
          src="/assets/Kurnool/transplant.jpg"
          width={864}
          height={552}
          loading="lazy"
          alt="Two surgeons performing an operation in a TX Hospitals theatre"
        />
        <div>
          <h2>Kidney and liver transplant in Kurnool</h2>
          <p className={styles.txLead}>
            When a kidney or the liver stops working, a transplant may help. Our team
            guides you and your donor at every stage.
          </p>

          <div className={styles.two}>
            <div>
              <h3>Kidney transplant</h3>
              <ul>
                <li>Advanced kidney disease and long-term dialysis</li>
                <li>Blood group and tissue matching with your donor</li>
                <li>Planning a transplant before dialysis starts</li>
                <li>Regular kidney function checks after surgery</li>
              </ul>
            </div>
            <div>
              <h3>Liver transplant</h3>
              <ul>
                <li>Liver failure, cirrhosis and some liver cancers</li>
                <li>Living donor and deceased donor options</li>
                <li>Scans to study the liver and its blood vessels</li>
                <li>Diet, medicine and liver test follow-up</li>
              </ul>
            </div>
          </div>

          <div className={styles.acts}>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnO}`}
              onClick={onBookClick}
            >
              Book a transplant consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
