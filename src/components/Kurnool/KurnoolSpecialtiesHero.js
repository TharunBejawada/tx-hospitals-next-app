import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { toast } from "react-toastify";
import CONFIG from "@/config";
import { submitMyKareLead } from "@/utils/leadService";
import SearchableSelect from "@/components/Common/SearchableSelect";
import DatePicker from "@/components/Common/DatePicker";
import baseStyles from "./Kurnool.module.css";
import specStyles from "./KurnoolSpecialtiesPage.module.css";

const DEPARTMENTS = [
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
  "Not sure, please guide me",
];

export default function KurnoolSpecialtiesHero() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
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

  const handlePhoneChange = (e) => {
    const numeric = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(numeric);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!department) {
      toast.error("Please select a department");
      return;
    }
    if (!date) {
      toast.error("Please select a preferred date");
      return;
    }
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
      const payload = {
        to: "crm.txhospitals@gmail.com, venudas@txhospitals.in",
        cc: "info.txhospitals@gmail.com",
        subject: "New Inquiry from Kurnool Specialties Page",
        html: `
          <h3>New Specialties Page Inquiry - TX Hospitals Kurnool</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Mobile:</strong> ${phone}</p>
          <p><strong>Location:</strong> TX Hospitals Kurnool</p>
          <p><strong>Department:</strong> ${department || "Not Specified"}</p>
          <p><strong>Preferred Date:</strong> ${date || "Not Specified"}</p>
          <p><strong>Page:</strong> ${document.title || "Kurnool Specialties Page"}</p>
        `,
        page: document.title || "Kurnool Specialties Page",
        location: "TX Hospitals Kurnool",
        name,
        mobile: phone,
        concern: department || "Not Specified",
        doctor: department || "Not Specified",
        time: date,
      };

      await axios.post(`${CONFIG.API_BASE_URL}/send-email/dynamic-form`, payload);
      submitMyKareLead(payload);
      toast.success("Appointment request submitted successfully!");
      setName("");
      setPhone("");
      setDepartment("");
      setDate("");
      router.push("/thank-you-kurnool");
    } catch (error) {
      console.error("Error submitting Kurnool specialties inquiry:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={specStyles.fh}>
        <img
          src="/assets/Kurnool/hero.jpg"
          width={1343}
          height={1171}
          alt="TX Hospitals Kurnool"
        />
        <div className={`${baseStyles.w} ${specStyles.fhGrid}`}>
          <div>
            <h1>
              Medical Specialties <em>in Kurnool</em>
            </h1>
            <p className={specStyles.fhLead}>
              See the right specialist for you and your family at TX Hospitals,
              from everyday health problems to kidney and liver transplant.
            </p>
            <ul className={specStyles.tk}>
              <li>
                <svg className={specStyles.tkSvg} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11 2v2" />
                  <path d="M5 2v2" />
                  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                  <path d="M8 15a6 6 0 0 0 12 0v-3" />
                  <circle cx="20" cy="10" r="2" />
                </svg>
                Experienced specialists
              </li>
              <li>
                <svg className={specStyles.tkSvg} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                  <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                  <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                  <path d="M10 6h4" />
                  <path d="M10 10h4" />
                  <path d="M10 14h4" />
                  <path d="M10 18h4" />
                </svg>
                Consultation, tests and treatment in one hospital
              </li>
              <li>
                <svg className={specStyles.tkSvg} viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Emergency care, day and night
              </li>
            </ul>
          </div>

          <form className={specStyles.hform} onSubmit={handleSubmit}>
            <h2 className={specStyles.full}>
              Book an <em>Appointment</em>
            </h2>
            <label>
              Full name
              <input
                placeholder="Your name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              Phone number
              <input
                type="tel"
                placeholder="10-digit number"
                autoComplete="tel"
                value={phone}
                onChange={handlePhoneChange}
                title="Enter a 10-digit mobile number"
                required
              />
            </label>
            <label>
              Department
              <SearchableSelect
                id="kurnool-spec-dept"
                value={department}
                onChange={setDepartment}
                options={DEPARTMENTS}
                placeholder="Select department"
                searchPlaceholder="Search department..."
                variant="light"
              />
            </label>
            <label>
              Preferred date
              <DatePicker
                id="kurnool-spec-date"
                value={date}
                min={todayMin}
                onChange={setDate}
                variant="light"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className={`${baseStyles.btn} ${specStyles.full} ${specStyles.hformSubmit}`}
            >
              {loading ? "Submitting..." : "Book Appointment"}
            </button>
          </form>
        </div>
      </section>
  );
}
