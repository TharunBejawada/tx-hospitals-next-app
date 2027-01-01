import { useState, useRef } from "react";
import CONFIG from "@/config";
import Head from "next/head";
import SecondaryLayout from "@/components/Layouts/SecondaryLayout";
import KurnoolHero from "@/components/Kurnool/KurnoolHero";
import KurnoolAbout from "@/components/Kurnool/KurnoolAbout";
import KurnoolSpecialties from "@/components/Kurnool/KurnoolSpecialties";
import KurnoolTransplant from "@/components/Kurnool/KurnoolTransplant";
import KurnoolDoctors from "@/components/Kurnool/KurnoolDoctors";
import KurnoolWhyChoose from "@/components/Kurnool/KurnoolWhyChoose";
import KurnoolBlogs from "@/components/Kurnool/KurnoolBlogs";
import KurnoolCTA from "@/components/Kurnool/KurnoolCTA";
import KurnoolFAQ from "@/components/Kurnool/KurnoolFAQ";
import KurnoolLocations from "@/components/Kurnool/KurnoolLocations";
import Breadcrumb from "@/components/Common/Breadcrumb";
import LocalitySchema from "@/utils/LocalitySchema";
import { getTopBranchDoctors } from "@/utils/branchDoctors";
import BookAppointmentForm from "@/components/Blogs/BookAppointemntForm";
import styles from "@/components/Kurnool/Kurnool.module.css";

export default function KurnoolPage({
  initialDoctors = [],
  initialBlogs = [],
  initialSpecialities = [],
}) {
  const [activeTab, setActiveTab] = useState("book");
  const [selectedPick, setSelectedPick] = useState("");
  const [extraSpecialtyOption, setExtraSpecialtyOption] = useState("");
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const nameInputRef = useRef(null);

  const openBookModal = () => setIsBookModalOpen(true);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedPick("");
  };

  const scrollToFormAndFocus = () => {
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      if (nameInputRef.current) {
        nameInputRef.current.focus({ preventScroll: true });
      }
    }, 250);
  };

  const handleSelectSpecialty = (specName) => {
    const optionLabel = `${specName} – any available doctor`;
    setActiveTab("book");
    setExtraSpecialtyOption(optionLabel);
    setSelectedPick(optionLabel);
    scrollToFormAndFocus();
  };

  const handleSelectDoctor = (doctorLabel) => {
    setActiveTab("book");
    setSelectedPick(doctorLabel);
    scrollToFormAndFocus();
  };

  return (
    <SecondaryLayout>
      <Head>
        <title>
          Multispeciality Hospital in Kurnool, AP | TX Hospitals Kurnool
        </title>
        <meta
          name="description"
          content="TX Hospitals Kurnool is a multispeciality hospital in Budhawarpeta, Kurnool, with specialist doctors, kidney care and 24/7 emergency care. Call +91 91445 14459 to book."
        />
        <meta
          name="keywords"
          content="multispeciality hospital in Kurnool, Best hospitals in Kurnool, Top hospitals in Kurnool"
        />
        <link rel="canonical" href="https://txhospitals.in/india/andhra-pradesh/kurnool/" />
      </Head>
      <LocalitySchema
        location="kurnool"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Kurnool" }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Kurnool" }]} />
      </div>

      <div className={styles.kurnoolRoot}>
        <KurnoolHero
          activeTab={activeTab}
          onTabChange={handleTabChange}
          selectedPick={selectedPick}
          onPickChange={setSelectedPick}
          extraSpecialtyOption={extraSpecialtyOption}
          doctorsList={initialDoctors}
          nameInputRef={nameInputRef}
        />
        <KurnoolAbout onBookClick={openBookModal} />
        <KurnoolSpecialties
          initialSpecialities={initialSpecialities}
          onSelectSpecialty={handleSelectSpecialty}
        />
        <KurnoolTransplant onBookClick={openBookModal} />
        <KurnoolDoctors
          initialDoctors={initialDoctors}
          onBookClick={openBookModal}
        />
        <KurnoolWhyChoose />
        <KurnoolBlogs initialBlogs={initialBlogs} />
        <KurnoolCTA onBookClick={openBookModal} />
        <KurnoolFAQ />
        <KurnoolLocations />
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
    console.error("Failed to fetch specialities for Kurnool:", e);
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
    console.error("Failed to fetch doctors for Kurnool:", e);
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
    console.error("Failed to fetch blogs for Kurnool:", e);
  }

  return {
    props: {
      initialDoctors,
      initialBlogs,
      initialSpecialities,
    },
  };
}
