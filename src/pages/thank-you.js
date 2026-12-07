import React, { useEffect } from 'react';
import Head from "next/head";
import SecondaryLayout from '@/components/Layouts/SecondaryLayout';
import ThankYouPage from '@/components/HomePage/Thankyou';

export default function Doctors_Page() {
    useEffect(() => {
        if (typeof window !== 'undefined' && window.fbq) {
            window.fbq('track', 'Lead');
        }
    }, []);

    return (
        <>
            <Head>
                <title>Thank You | Request Received | TX Hospitals</title>
                <meta
                    name="description"
                    content="Thank you for contacting TX Hospitals, Hyderabad. Our team will call you shortly to confirm your request. For urgent medical help, call 09144514459 now."
                />
                <meta name="keywords" content="TX Hospitals, TX Hospitals Hyderabad, TX Hospitals thank you, TX Hospitals appointment request, TX Hospitals enquiry submitted" />
            </Head>
            <SecondaryLayout>
                <ThankYouPage />
            </SecondaryLayout>
        </>
    );
}