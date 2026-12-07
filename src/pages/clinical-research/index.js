import Head from "next/head";
import SecondaryLayout from "@/components/Layouts/SecondaryLayout";
import ClinicalResearchLanding from "@/components/ClinicalResearch/ClinicalResearchLanding";
import Breadcrumb from "@/components/Common/Breadcrumb";

export default function ClinicalResearchPage() {
    return (
        <>
            <Head>
                <title>Clinical Research & Trials in Hyderabad | TX Hospitals</title>
                <meta name="description" content="Clinical research at TX Hospitals, Hyderabad: Phase II-IV, BA/BE and observational studies with 2 registered ethics committees. Call 09144514459 to enquire." />
                <meta name="keywords" content="clinical research Hyderabad, clinical trials in Hyderabad, clinical trials India, clinical research centre Hyderabad, clinical research hospital, TX Hospitals clinical research, Phase II III IV clinical trials, BA BE studies Hyderabad, post marketing surveillance studies, real world evidence studies, investigator initiated trials, observational studies Hyderabad, medical device clinical trials, institutional ethics committee Hyderabad, cardiology clinical trials Hyderabad" />
            </Head>
            <SecondaryLayout hideFooter={true} isClinicalResearch={true}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                    <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Clinical Research" }]} />
                </div>
                <ClinicalResearchLanding />
            </SecondaryLayout>
        </>
    );
}
