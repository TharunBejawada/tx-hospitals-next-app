import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { toast } from "react-toastify";
import CONFIG from "@/config";
import { submitMyKareLead } from "@/utils/leadService";
import styles from "./Kurnool.module.css";

const SPECIALITIES_LIST = [
  "Kidney Transplant",
  "Liver Transplant",
  "Nephrology",
  "Cardiology",
  "Neurosurgery",
  "Orthopaedics",
  "Gastroenterology",
  "Obstetrics & Gynaecology",
  "Paediatrics",
  "General & Internal Medicine",
  "Urology",
  "Cardiothoracic & Cardiac Surgery",
  "Pulmonology, Chest & Allergy",
  "Surgical Gastroenterology",
  "Paediatric Surgery",
  "General Surgery",
  "Critical Care",
  "ENT",
  "Ophthalmology",
  "Dentistry",
  "Maxillofacial Surgery",
  "Plastic & Cosmetic Surgery",
  "Physiotherapy",
  "Radiology",
];

const HEALTH_PACKAGES = [
  "Whole Body Checkup",
  "Executive Health Checkup – Pro",
  "Master Health Checkup",
  "General Quick Checkup",
  "Cardiac Health Checkup",
  "Gastro Health Checkup",
  "Kidney Health Checkup",
  "Lungs Health Checkup",
];

export default function KurnoolHero({
  activeTab,
  onTabChange,
  selectedPick,
  onPickChange,
  extraSpecialtyOption,
  doctorsList = [],
  nameInputRef,
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [todayMin, setTodayMin] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const n = new Date();
    const yyyy = n.getFullYear();
    const mm = String(n.getMonth() + 1).padStart(2, "0");
    const dd = String(n.getDate()).padStart(2, "0");
    setTodayMin(`${yyyy}-${mm}-${dd}`);
  }, []);

  const doctorOptions = React.useMemo(() => {
    const base =
      doctorsList && doctorsList.length > 0
        ? doctorsList.map((d) =>
            d.department ? `${d.name} – ${d.department}` : d.name
          )
        : [];
    if (extraSpecialtyOption && !base.includes(extraSpecialtyOption)) {
      return [extraSpecialtyOption, ...base];
    }
    return base;
  }, [doctorsList, extraSpecialtyOption]);

  const tabMeta = {
    book: {
      label: "Select doctor",
      placeholder: "Select Doctor",
      options: doctorOptions,
      cta: "Confirm Appointment",
      subjectType: "Book Appointment",
    },
    opinion: {
      label: "Select speciality",
      placeholder: "Select Speciality",
      options: SPECIALITIES_LIST,
      cta: "Request Second Opinion",
      subjectType: "Second Opinion",
    },
    checkup: {
      label: "Select package",
      placeholder: "Select Package",
      options: HEALTH_PACKAGES,
      cta: "Book Health Checkup",
      subjectType: "Book Health Checkup",
    },
  };

  const currentMeta = tabMeta[activeTab] || tabMeta.book;

  const handlePhoneChange = (e) => {
    const numeric = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(numeric);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    if (date) {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        toast.error("Please select today or a future date");
        return;
      }
    }

    setLoading(true);
    try {
      const selectedItemLabel =
        activeTab === "book"
          ? "Doctor"
          : activeTab === "opinion"
          ? "Second Opinion"
          : "Health Package";

      const payload = {
        to: "crm.txhospitals@gmail.com, venudas@txhospitals.in",
        cc: "info.txhospitals@gmail.com",
        subject: `New Inquiry from Kurnool Hero Section (${currentMeta.subjectType})`,
        html: `
          <h3>New Hero Section Inquiry - Kurnool Landing Page</h3>
          <p><strong>Type:</strong> ${activeTab}</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Mobile:</strong> ${phone}</p>
          <p><strong>Location:</strong> TX Hospitals Kurnool</p>
          <p><strong>${selectedItemLabel}:</strong> ${selectedPick || "Not Specified"}</p>
          <p><strong>Preferred Date:</strong> ${date || "Not Specified"}</p>
          <p><strong>Page:</strong> ${document.title || "Kurnool Landing Page"}</p>
        `,
        page: document.title || "Kurnool Landing Page",
        location: "TX Hospitals Kurnool",
        name,
        mobile: phone,
        concern: selectedPick || "Not Specified",
        doctor: selectedPick || "Not Specified",
        time: date,
      };

      await axios.post(`${CONFIG.API_BASE_URL}/send-email/dynamic-form`, payload);
      submitMyKareLead(payload);
      toast.success("Appointment request submitted successfully!");
      setName("");
      setPhone("");
      setDate("");
      onPickChange("");
      router.push("/thank-you-kurnool");
    } catch (error) {
      console.error("Error submitting Kurnool inquiry:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSideTabClick = (tab) => {
    onTabChange(tab);
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      if (nameInputRef?.current) {
        nameInputRef.current.focus({ preventScroll: true });
      }
    }, 250);
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.pic1}>
          <img
            src="/assets/Kurnool/hero.jpg"
            width={1343}
            height={1171}
            alt="TX Hospitals Kurnool building"
            fetchPriority="high"
          />
        </div>

        <div className={styles.panel} id="book">
          <div>
            <h1>Best Multispeciality Hospitals in Kurnool</h1>
            <p className={styles.h1s}>
              Kidney and liver transplant, emergency and complete family care in Kurnool.
            </p>
          </div>

          <div className={styles.tabs2} role="group" aria-label="What would you like to do?">
            <button
              type="button"
              aria-pressed={activeTab === "book"}
              onClick={() => onTabChange("book")}
            >
              Book Appointment
            </button>
            <button
              type="button"
              aria-pressed={activeTab === "opinion"}
              onClick={() => onTabChange("opinion")}
            >
              Second Opinion
            </button>
            <button
              type="button"
              aria-pressed={activeTab === "checkup"}
              onClick={() => onTabChange("checkup")}
            >
              Book Health Checkup
            </button>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label>
              <span>Full name</span>
              <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <input
                ref={nameInputRef}
                id="kurnool-name"
                placeholder="Full Name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label>
              <span>Phone number</span>
              <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <input
                id="kurnool-phone"
                type="tel"
                placeholder="Phone Number"
                autoComplete="tel"
                value={phone}
                onChange={handlePhoneChange}
                title="Enter a 10-digit mobile number"
                required
              />
            </label>

            <label>
              <span>Location</span>
              <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <select disabled value="Kurnool" aria-label="Location">
                <option value="Kurnool">Kurnool</option>
              </select>
            </label>

            <label>
              <span>{currentMeta.label}</span>
              <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 2v2" />
                <path d="M5 2v2" />
                <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                <path d="M8 15a6 6 0 0 0 12 0v-3" />
                <circle cx="20" cy="10" r="2" />
              </svg>
              <select
                value={selectedPick}
                onChange={(e) => onPickChange(e.target.value)}
                required
              >
                <option value="">{currentMeta.placeholder}</option>
                {currentMeta.options.length === 0 ? (
                  <option value="" disabled>
                    No data
                  </option>
                ) : (
                  currentMeta.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))
                )}
              </select>
            </label>

            <label>
              <span>Preferred date</span>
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
              <input
                type="date"
                value={date}
                min={todayMin}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>

            <button className={styles.btn} type="submit" disabled={loading}>
              <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
                <path d="m9 16 2 2 4-4" />
              </svg>
              <span>{loading ? "Submitting..." : currentMeta.cta}</span>
            </button>
          </form>

          <ul className={styles.quick}>
            <li>
              <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>
                <b>Available 24/7</b>Emergency Care
              </span>
            </li>
            <li>
              <span>
                <b>Multispeciality</b>Hospitals
              </span>
            </li>
            <li>
              <span>
                <b>Transplant Care</b>Kidney &amp; Liver
              </span>
            </li>
          </ul>
        </div>
      </section>

      <div className={styles.side}>
        <button
          type="button"
          style={{ "--c": "#BD385C" }}
          aria-label="Book appointment"
          onClick={() => handleSideTabClick("book")}
        >
          <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
            <path d="M3 10h18" />
            <path d="M16 19h6" />
            <path d="M19 16v6" />
          </svg>
          <span>Appointment</span>
        </button>

        <button
          type="button"
          style={{ "--c": "#7c3aed" }}
          aria-label="Second opinion"
          onClick={() => handleSideTabClick("opinion")}
        >
          <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M12 7v6" />
            <path d="M9 10h6" />
          </svg>
          <span>2nd Opinion</span>
        </button>

        <button
          type="button"
          className={styles.sideCheckup}
          style={{ "--c": "#07835a" }}
          aria-label="Book health checkup"
          onClick={() => handleSideTabClick("checkup")}
        >
          <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span>Checkup</span>
        </button>

        <a
          href="https://wa.me/919144514459"
          target="_blank"
          rel="noopener noreferrer"
          style={{ "--c": "#128c4a" }}
          aria-label="WhatsApp"
        >
          <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        <a href="tel:+919144514459" style={{ "--c": "#2563eb" }} aria-label="Call us">
          <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Call Us</span>
        </a>
      </div>
    </>
  );
}
