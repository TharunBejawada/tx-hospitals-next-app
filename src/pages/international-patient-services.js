import React from 'react';
import Head from "next/head";
import SecondaryLayout from '@/components/Layouts/SecondaryLayout';
import IPLandingPage from '@/components/InternationalPatients/IPLandingPage';
import Breadcrumb from '@/components/Common/Breadcrumb';
import FAQSchema from '@/utils/FAQSchema';
import { IP_FAQS } from '@/components/InternationalPatients/IPFAQSection';

export default function International_Patients() {
    return (
        <>
            <Head>
                <title>International Patient Services in Hyderabad | TX Hospitals</title>
                <meta name="description" content="TX Hospitals in Hyderabad offers dedicated international patient services. visa & travel planning, second opinions, translator support, and global-intelligent care. Call 09144514459." />
                <meta name="keywords" content="International Patient Services Hyderabad, Medical tourism Hyderabad, International patients hospital Hyderabad, TX Hospitals medical tourism, Global patient care Hyderabad, Medical visa assistance Hyderabad" />
            </Head>
            {/* Structured Schema for FAQPage Rich Snippets in Search Engine Results */}
            <FAQSchema faqs={IP_FAQS} />
            <SecondaryLayout>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                    <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "International Patient Services" }]} />
                </div>
                <IPLandingPage />
            </SecondaryLayout>
        </>
    );
}
