import React from 'react';
import Head from "next/head";
import SecondaryLayout from '@/components/Layouts/SecondaryLayout';
import Management from '@/components/Management/Management';
import Breadcrumb from '@/components/Common/Breadcrumb';

export default function Management_Page() {
    return (
        <>
            <Head>
                <title>TX Hospitals Management | Leadership Team in Hyderabad</title>
                <meta name="description" content="Meet the TX Hospitals management team: directors, COOs, finance and HR leaders behind our 4 Hyderabad hospitals. Questions? Call 09144514459 to connect." />
                <meta name="keywords" content="TX Hospitals Hyderabad, Multi-specialty hospital Hyderabad, Super specialty hospital Hyderabad, Best hospital in Hyderabad, Top Hospitals in Hyderabad" />
            </Head>
            <SecondaryLayout>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                    <Breadcrumb items={[
                        { label: "Home", href: "/" },
                        { label: "About Us", href: "/about-us" },
                        { label: "Management Team" }
                    ]} />
                </div>
                <Management />
            </SecondaryLayout>
        </>
    );
}