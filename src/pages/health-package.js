import React from 'react';
import Head from "next/head";
import SecondaryLayout from '@/components/Layouts/SecondaryLayout';
import HPLandingPage from '@/components/HealthPackages/HPLandingPage';
import axios from 'axios';
import CONFIG from '@/config';

export async function getServerSideProps() {
    try {
        const res = await axios.get(`${CONFIG.API_BASE_URL}/new-healthpackages/getAllHealthPackages`, { timeout: 6000 });
        const initialPackages = res.data?.Items || [];
        return {
            props: {
                initialPackages
            }
        };
    } catch (err) {
        console.error("SSR Health packages error:", err.message);
        return {
            props: {
                initialPackages: []
            }
        };
    }
}

export default function Health_Packages({ initialPackages }) {
    return (
        <>
            <Head>
                <title>Best Health Checkup Packages in Hyderabad | TX Hospitals</title>
                <meta name="description" content="Book health checkup packages in Hyderabad at TX Hospitals: plans includes full body, master, cardiac & executive checkups. Call 091445 14459 to book now." />
                <meta name="keywords" content="health checkup packages in Hyderabad, full body checkup in Hyderabad, full body health checkup in Hyderabad, master health checkup in Hyderabad, executive health checkup, cardiac health checkup, whole body checkup, preventive health checkup, full body checkup price, TX Hospitals health checkup packages, kidney health checkup package, lungs health checkup package, gastro health checkup package, orthopedic health checkup package." />
            </Head>
            <SecondaryLayout>
                <HPLandingPage initialPackages={initialPackages} />
            </SecondaryLayout>
        </>
    );
}
