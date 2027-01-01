import { useState } from "react";
import Head from "next/head";
import CONFIG from "@/config";
import SecondaryLayout from "@/components/Layouts/SecondaryLayout";
import Breadcrumb from "@/components/Common/Breadcrumb";
import LocalitySchema from "@/utils/LocalitySchema";
import { getTopBranchDoctors } from "@/utils/branchDoctors";
import BookAppointmentForm from "@/components/Blogs/BookAppointemntForm";
import KurnoolSpecialtiesHero from "@/components/Kurnool/KurnoolSpecialtiesHero";
import KurnoolSpecialtiesDepts from "@/components/Kurnool/KurnoolSpecialtiesDepts";
import KurnoolDoctors from "@/components/Kurnool/KurnoolDoctors";
import {
  KurnoolVisitSteps,
  KurnoolSecondOpinion,
  KurnoolEmergencyBanner,
} from "@/components/Kurnool/KurnoolSpecialtiesExtra";
import KurnoolBlogs from "@/components/Kurnool/KurnoolBlogs";
import KurnoolFAQ from "@/components/Kurnool/KurnoolFAQ";
import styles from "@/components/Kurnool/Kurnool.module.css";

const SPECIALTIES_FAQS = [
  {
    q: "What specialties are available at TX Hospitals, Kurnool?",
    a: "Kidney and liver transplant, nephrology, urology, cardiology, cardiac surgery, neurosurgery, orthopaedics, gastroenterology, gynaecology, paediatrics, general medicine, general surgery, ENT, eye care, dentistry and more. The full list is on this page.",
  },
  {
    q: "Is TX Hospitals, Kurnool a multispeciality hospital?",
    a: "Yes. Specialists from many departments work in one hospital, so your doctors can plan your treatment together.",
  },
  {
    q: "Which doctor should I see for a kidney problem?",
    a: "See a nephrologist for kidney disease, high creatinine or dialysis. See a urologist for kidney stones, prostate or urine flow problems.",
  },
  {
    q: "Which doctor should I see for a liver problem?",
    a: "Start with a gastroenterologist. If your liver disease is advanced, the doctor will refer you to the transplant team.",
  },
  {
    q: "What should I do for chest pain?",
    a: "Treat chest pain as an emergency. Come to the hospital straight away and do not wait for an appointment. For routine heart checks, book with a cardiologist.",
  },
  {
    q: "Can I see more than one specialist?",
    a: "Yes. If you have more than one health problem, your doctor can refer you to another specialist in the same hospital.",
  },
  {
    q: "Which doctor treats joint pain, fractures and arthritis?",
    a: "See an orthopaedic specialist. Physiotherapy may also be part of your treatment.",
  },
  {
    q: "I am not sure which department I need. What should I do?",
    a: "Book with General and Internal Medicine, or call +91 91445 14459 and tell us your symptoms. We will guide you.",
  },
  {
    q: "Can I get a second opinion?",
    a: "Yes. Choose Second Opinion when you book, and bring your reports, scans and prescriptions.",
  },
  {
    q: "How do I book a consultation?",
    a: "Tap any department on this page, call or WhatsApp +91 91445 14459, or visit the reception desk.",
  },
];

export default function KurnoolSpecialtiesPage({
  initialDoctors = [],
  initialBlogs = [],
  initialSpecialities = [],
}) {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const openBookModal = () => setIsBookModalOpen(true);

  return (
    <SecondaryLayout>
      <Head>
        <title>Hospital Specialties in Kurnool, AP | TX Hospitals Kurnool</title>
        <meta
          name="description"
          content="Explore hospital specialities in Kurnool at TX Hospitals Kurnool, from cardiology and nephrology to orthopaedics and paediatrics. Call or book an appointment today."
        />
        <meta name="keywords" content="Hospital Specialities in Kurnool" />
        <link
          rel="canonical"
          href="https://txhospitals.in/india/andhra-pradesh/kurnool/specialties/"
        />
      </Head>

      <LocalitySchema
        location="kurnool"
        pageTitle="Hospital Specialties in Kurnool, AP | TX Hospitals Kurnool"
        pageUrl="/india/andhra-pradesh/kurnool/specialties/"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Kurnool", href: "/india/andhra-pradesh/kurnool/" },
          { label: "Specialties" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Kurnool", href: "/india/andhra-pradesh/kurnool/" },
            { label: "Specialties" },
          ]}
        />
      </div>

      <div className={styles.kurnoolRoot}>
        <KurnoolSpecialtiesHero onBookClick={openBookModal} />
        <KurnoolSpecialtiesDepts
          initialSpecialities={initialSpecialities}
          onBookClick={openBookModal}
        />
        <KurnoolDoctors
          initialDoctors={initialDoctors}
          onBookClick={openBookModal}
          heading={
            <>
              Meet Our <em>Specialists</em>
            </>
          }
          subtitle="Our doctors listen to your problem, explain your reports in simple words and help you choose the right treatment. Meet the specialists who care for you and your family in Kurnool."
        />
        <KurnoolVisitSteps />
        <KurnoolSecondOpinion onBookClick={openBookModal} />
        <KurnoolEmergencyBanner />
        <KurnoolBlogs
          initialBlogs={initialBlogs}
          subtitle="Read simple, useful articles on kidney and liver health from TX Hospitals. Learn about symptoms, treatment choices and organ donation, so you can ask your doctor better questions at your visit."
        />
        <KurnoolFAQ
          faqs={SPECIALTIES_FAQS}
          faqSubtitle="Not sure which doctor to see or how to book? Here are clear answers to the questions patients ask us most about departments, second opinions and appointments at TX Hospitals, Kurnool."
          contactSubtitle="Our hospital is in Kurnool, close to the Government General Hospital. Use the map for directions, or call us before you travel and our team will gladly help you reach us."
        />
      </div>

      {isBookModalOpen && (
        <BookAppointmentForm
          showModal={isBookModalOpen}
          setShowModal={setIsBookModalOpen}
          redirectUrl="/thank-you-kurnool"
          defaultLocation="TX Hospitals Kurnool"
        />
      )}
    </SecondaryLayout>
  );
}

export async function getServerSideProps({ res }) {
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=60, stale-while-revalidate=300"
  );

  let initialDoctors = [];
  let initialBlogs = [];
  let initialSpecialities = [];

  try {
    const specRes = await fetch(
      `${CONFIG.API_BASE_URL}/api/specialities/${encodeURIComponent("Kurnool")}`
    );
    if (specRes.ok) {
      const sData = await specRes.json();
      if (Array.isArray(sData)) {
        initialSpecialities = sData;
      }
    }
  } catch (e) {
    console.error("Failed to fetch specialities for Kurnool Specialties:", e);
  }

  try {
    let docsRes = await fetch(`${CONFIG.API_BASE_URL}/getDoctorsList`);
    if (!docsRes.ok) {
      docsRes = await fetch(`${CONFIG.API_BASE_URL}/getAllDoctors`);
    }
    if (docsRes.ok) {
      const data = await docsRes.json();
      initialDoctors = getTopBranchDoctors(data, "Kurnool", 6);
    }
  } catch (e) {
    console.error("Failed to fetch doctors for Kurnool Specialties:", e);
  }

  try {
    const blogsRes = await fetch(
      `${CONFIG.API_BASE_URL}/blogs/getBlogsList/${encodeURIComponent("Kurnool")}`
    );
    if (blogsRes.ok) {
      const bData = await blogsRes.json();
      const rawBlogs = Array.isArray(bData)
        ? bData
        : Array.isArray(bData?.Items)
        ? bData.Items
        : Array.isArray(bData?.blogs)
        ? bData.blogs
        : Array.isArray(bData?.data)
        ? bData.data
        : [];
      initialBlogs = rawBlogs
        .filter(
          (b) =>
            (b.status ? b.status === "active" : b.enabled !== false) &&
            b.status !== "inactive" &&
            b.enabled !== false
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt || b.timeline || b.updatedAt || 0) -
            new Date(a.createdAt || a.timeline || a.updatedAt || 0)
        );
    }
  } catch (e) {
    console.error("Failed to fetch blogs for Kurnool Specialties:", e);
  }

  return {
    props: {
      initialDoctors,
      initialBlogs,
      initialSpecialities,
    },
  };
}
