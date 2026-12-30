import React from 'react';
import Head from "next/head";
import SecondaryLayout from '@/components/Layouts/SecondaryLayout';
import DoctorsLandingPage from '@/components/Doctors/DoctorsLandingPage';
import axios from 'axios';
import CONFIG from '@/config';

const BRANCH_METADATA = {
    "uppal-doctors": {
        location: "Uppal",
        title: "TX Hospitals Uppal Doctors | Specialists in Uppal, Hyderabad",
        description: "Meet specialist doctors in uppal at TX Hospitals Uppal: cardiology, neurology, nephrology, urology, gynaecology, gastro, ortho, ENT & more. Call +91 91445 14459",
        keywords: "doctors in Uppal, top doctors in Uppal Hyderabad, best surgeons in Uppal, TX Hospitals Uppal doctors list, hospital doctors Uppal",
        heading: "Specialist Doctors at TX Hospitals Uppal, Hyderabad",
    },
    "miyapur-doctors": {
        location: "Miyapur",
        title: "Best Specialist Doctors in Miyapur, Hyderabad | TX Hospitals",
        description: "Find Specialist doctors in Miyapur, Hyderabad at TX Hospitals. Search by specialty and view doctor profiles and qualifications. For appointments, call 09144514459.",
        keywords: "doctors in Miyapur, top doctors in Miyapur Hyderabad, best surgeons in Miyapur, TX Hospitals Miyapur doctors list, hospital doctors Miyapur",
        heading: "Best Specialist Doctors in Miyapur, Hyderabad",
    },
    "kachiguda-doctors": {
        location: "Kachiguda",
        title: "TX Hospital Kachiguda Doctors | Specialists in Hyderabad",
        description: "Book an appointment with specialist doctors at TX Hospitals Kachiguda, Hyderabad: cardiology, oncology, neurology, gastroenterology, and more. Call 09144514459.",
        keywords: "doctors in Kachiguda, top doctors in Kachiguda Hyderabad, best surgeons in Kachiguda, TX Hospitals Kachiguda doctors list, hospital doctors Kachiguda",
        heading: "Find a Doctor at TX Hospital Kachiguda, Hyderabad",
    },
    "banjara-hills-doctors": {
        location: "Banjara Hills",
        title: "Find Best Doctors in Banjara Hills, Hyderabad | TX Hospitals",
        description: "Find doctors in Banjara Hills, Hyderabad at TX Hospitals. View doctor profiles, qualifications and specialties. To book an appointment, call 09144514459.",
        keywords: "doctors in Banjara Hills, top doctors in Banjara Hills Hyderabad, best surgeons in Banjara Hills, TX Hospitals Banjara Hills doctors list, hospital doctors Banjara Hills",
        heading: "Find Specialist Doctors in Banjara Hills, Hyderabad",
    },
    "kurnool-doctors": {
        location: "Kurnool",
        title: "Best Specialist Doctors in Kurnool, Andhra Pradesh | TX Hospitals",
        description: "Find specialist doctors in Kurnool, Andhra Pradesh at TX Hospitals. Search by specialty and view doctor profiles and qualifications. For appointments, call +91 91445 14459.",
        keywords: "doctors in Kurnool, top doctors in Kurnool, best surgeons in Kurnool, TX Hospitals Kurnool doctors list, hospital doctors Kurnool",
        heading: "Best Specialist Doctors at TX Hospitals Kurnool",
    },
};

const BRANCH_SLUG_MAP = {
    "banjara-hills-doctors": "banjara-hills-doctors",
    "kachiguda-doctors": "kachiguda-doctors",
    "miyapur-doctors": "miyapur-doctors",
    "uppal-doctors": "uppal-doctors",
    "kurnool-doctors": "kurnool-doctors",

    // Aliases to canonicalize
    "banjarahills-doctors": "banjara-hills-doctors",
    "banjara-hills": "banjara-hills-doctors",
    "banjarahills": "banjara-hills-doctors",
    "kachiguda": "kachiguda-doctors",
    "miyapur": "miyapur-doctors",
    "uppal": "uppal-doctors",
    "kurnool": "kurnool-doctors",
    "doctors-in-banjara-hills": "banjara-hills-doctors",
    "doctors-in-kachiguda": "kachiguda-doctors",
    "doctors-in-miyapur": "miyapur-doctors",
    "doctors-in-uppal": "uppal-doctors",
    "doctors-in-kurnool": "kurnool-doctors",
};

export async function getServerSideProps(context) {
    const rawSlug = context.params?.slug ? String(context.params.slug).trim().toLowerCase() : "";
    const canonicalSlug = BRANCH_SLUG_MAP[rawSlug];

    if (!canonicalSlug || !BRANCH_METADATA[canonicalSlug]) {
        return {
            notFound: true,
        };
    }

    if (rawSlug !== canonicalSlug) {
        return {
            redirect: {
                destination: `/find-doctor/${canonicalSlug}/`,
                permanent: true,
            },
        };
    }

    const branchMeta = BRANCH_METADATA[canonicalSlug];

    try {
        let response;
        try {
            response = await axios.get(`${CONFIG.API_BASE_URL}/getDoctorsList`, { timeout: 6000 });
        } catch (e) {
            response = await axios.get(`${CONFIG.API_BASE_URL}/getAllDoctors`, { timeout: 6000 });
        }
        let initialDoctors = Array.isArray(response?.data) ? response.data : [];
        if (initialDoctors.length === 0) {
            try {
                const fallback = await axios.get(`${CONFIG.API_BASE_URL}/getAllDoctors`, { timeout: 6000 });
                if (Array.isArray(fallback?.data) && fallback.data.length > 0) {
                    initialDoctors = fallback.data;
                }
            } catch (_) { }
        }

        return {
            props: {
                initialDoctors,
                initialLocation: branchMeta.location,
                canonicalSlug,
                pageTitle: branchMeta.title,
                pageDescription: branchMeta.description,
                pageKeywords: branchMeta.keywords,
                pageHeading: branchMeta.heading,
            }
        };
    } catch (err) {
        console.error("SSR Doctors list error:", err.message);
        return {
            props: {
                initialDoctors: [],
                initialLocation: branchMeta.location,
                canonicalSlug,
                pageTitle: branchMeta.title,
                pageDescription: branchMeta.description,
                pageKeywords: branchMeta.keywords,
                pageHeading: branchMeta.heading,
            }
        };
    }
}

export default function BranchDoctor_Page({
    initialDoctors,
    initialLocation,
    canonicalSlug,
    pageTitle,
    pageDescription,
    pageKeywords,
    pageHeading,
}) {
    const canonicalUrl = `https://txhospitals.in/find-doctor/${canonicalSlug}/`;

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription} />
                <meta name="keywords" content={pageKeywords} />
                <link rel="canonical" href={canonicalUrl} key="canonical" />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:type" content="website" />
            </Head>
            <SecondaryLayout>
                <DoctorsLandingPage
                    initialDoctors={initialDoctors}
                    initialLocation={initialLocation}
                    customHeading={pageHeading}
                />
            </SecondaryLayout>
        </>
    );
}
