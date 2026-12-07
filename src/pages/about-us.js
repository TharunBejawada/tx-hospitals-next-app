import React from 'react';
import Head from "next/head";
import SecondaryLayout from '@/components/Layouts/SecondaryLayout';
import OverviewPage from '@/components/Overview/OverviewPage';
import Breadcrumb from '@/components/Common/Breadcrumb';

export default function Overview_Page() {
    return (
        <>
            <Head>
                <title>About TX Hospitals: Multispecialty Hospitals in Hyderabad</title>
                <meta name="description" content="TX Hospitals is a Hyderabad multispecialty hospital group since 2020, with hospitals in Banjara Hills, Kachiguda, Uppal & Miyapur. Book an appointment today 091445 14459" />
                <meta name="keywords" content="best multi specialty hospital in uppal, best multi specialty hospital in kachiguda, best multi specialty hospital in banjarahills, best multi specialty hospital in hyderabad, top multi specialty hospital in kachiguda, top multi specialty hospital in uppal, top multi specialty hospital in banjarahills, top multispecialty hospital in hyderabad" />
            </Head>
            <SecondaryLayout>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                    <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
                </div>
                <OverviewPage />
            </SecondaryLayout>
        </>
    );
}