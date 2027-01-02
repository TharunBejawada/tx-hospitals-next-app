import { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import useIsMobile from "@/hooks/useIsMobile";
import SecondaryLayout from "@/components/Layouts/SecondaryLayout";
import COEOverview from "@/components/COE/COEOverview";
import DiseasesTreatments from "@/components/COE/DiseasesTreatments";
import Diagnosties from "@/components/COE/Diagnosties";
import Procedures from "@/components/COE/Procedures";
import Doctors from "@/components/COE/Doctors";
import { getDepartmentDetails } from "@/utils/departmentUtils";
import Breadcrumb from "@/components/Common/Breadcrumb";
import DTDDetailsPage from "@/components/DiseaseAndTreatment/DTDDetailsPage";
import ProcedureDetailsPage from "@/components/Procedures/ProcedureDetailsPage";
import DiagnosticPage from "@/components/DiagnosticsPage/DiagnosticPage";
import CONFIG from "@/config";
import dynamic from "next/dynamic";

const OurLocations = dynamic(() => import("@/components/HomePage/OurLocations"), {
    loading: () => <div className="w-full min-h-[200px] animate-pulse bg-white" />
});

export async function getServerSideProps(context) {
    if (context.res) {
        context.res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    }

    const rawSlug = context.params?.slug || [];
    if (!rawSlug || rawSlug.length === 0) {
        return { redirect: { destination: "/specialities/", permanent: false } };
    }

    const slug = (Array.isArray(rawSlug) ? rawSlug : [rawSlug])
        .filter(s => typeof s === "string" && !s.startsWith("_gl=") && !s.includes("_gcl_"))
        .map(s => s.split("?")[0]);

    let dep = slug[0] || null;
    const second = slug[1] || null;
    const third = slug[2] || null;

    if (dep === "cardiothoracic-and-vascular-surgery-hospitals") {
        dep = "cardiothoracic-vascular-surgery";
    } else if (dep === "medical-gastro-hospitals") {
        dep = "medical-gastroenterology";
    } else if (dep === "surgical-gastro-hospitals" || dep === "surgical-gastroenterology-hospitals") {
        dep = "surgical-gastroenterology";
    } else if (dep === "gynecology-hospitals" || dep === "gynecology") {
        dep = "gynaecology";
    } else if (dep === "pediatric-hospitals" || dep === "pediatrics") {
        dep = "paediatrics";
    }

    let initialRouteType = null;
    let initialTab = null;
    let initialUrl = null;

    if (!second) {
        initialRouteType = "coe-main";
        initialTab = "";
    } else {
        const validTabs = [
            "disease-and-treatment",
            "diagnostics",
            "procedures",
            "our-clinical-team",
        ];

        if (validTabs.includes(second) && !third) {
            initialRouteType = "coe-tab";
            initialTab = second;
        } else if (second === "disease-and-treatment" && third) {
            initialRouteType = "dat-detail";
            initialUrl = `/specialities/${dep}/disease-and-treatment/${third}/`;
        } else if (second === "procedures" && third) {
            initialRouteType = "procedure-detail";
            initialUrl = `/specialities/${dep}/procedures/${third}/`;
        } else if (second === "diagnostics" && third) {
            initialRouteType = "diagnostic-detail";
            initialUrl = `/specialities/${dep}/diagnostics/${third}/`;
        }
    }

    if (!initialRouteType) {
        return {
            redirect: {
                destination: "/",
                permanent: false,
            },
        };
    }

    let initialData = null;
    let initialDoctors = null;
    const timeout = 6000;

    try {
        if (initialRouteType === "coe-main" && dep) {
            const res = await axios.get(`${CONFIG.API_BASE_URL}/coe/getCategoryData/${dep}/Overview`, { timeout });
            initialData = res?.data || null;
        } else if (initialRouteType === "coe-tab" && dep) {
            if (initialTab === "disease-and-treatment") {
                const res = await axios.get(`${CONFIG.API_BASE_URL}/coe/getCategoryData/${dep}/${encodeURIComponent('Diseases & Treatment')}`, { timeout });
                initialData = res?.data || null;
            } else if (initialTab === "diagnostics") {
                const res = await axios.get(`${CONFIG.API_BASE_URL}/coe/getCategoryData/${dep}/Diagnosties`, { timeout });
                initialData = res?.data || null;
            } else if (initialTab === "procedures") {
                const res = await axios.get(`${CONFIG.API_BASE_URL}/coe/getCategoryData/${dep}/Procedures`, { timeout });
                initialData = res?.data || null;
            } else if (initialTab === "our-clinical-team") {
                const [metaRes, docsRes] = await Promise.all([
                    axios.get(`${CONFIG.API_BASE_URL}/coe/getCategoryData/${dep}/Doctors`, { timeout }).catch(() => null),
                    axios.get(`${CONFIG.API_BASE_URL}/getDoctorsList`, { timeout }).catch(() => axios.get(`${CONFIG.API_BASE_URL}/getAllDoctors`, { timeout })).catch(() => null)
                ]);
                initialData = metaRes?.data || null;
                initialDoctors = Array.isArray(docsRes?.data) ? docsRes.data : [];
            }
        } else if (initialRouteType === "dat-detail" && initialUrl) {
            const rawDatUrl = `/specialities/${slug[0]}/disease-and-treatment/${third}/`;
            let res = await axios.get(`${CONFIG.API_BASE_URL}/new-dieseasesandtreatments/getNewDATbyURL/${encodeURIComponent(rawDatUrl)}`, { timeout }).catch(() => null);
            let item = Array.isArray(res?.data) ? res.data[0] : (res?.data || null);
            if (item) {
                initialUrl = rawDatUrl;
            } else if (slug[0] && slug[0] !== dep) {
                res = await axios.get(`${CONFIG.API_BASE_URL}/new-dieseasesandtreatments/getNewDATbyURL/${encodeURIComponent(initialUrl)}`, { timeout }).catch(() => null);
                item = Array.isArray(res?.data) ? res.data[0] : (res?.data || null);
            }
            initialData = item || null;
        } else if (initialRouteType === "procedure-detail" && initialUrl) {
            const rawProcUrl = `/specialities/${slug[0]}/procedures/${third}/`;
            let res = await axios.get(`${CONFIG.API_BASE_URL}/new-procedures/getNewProceduresbyURL/${encodeURIComponent(rawProcUrl)}`, { timeout }).catch(() => null);
            let item = Array.isArray(res?.data) ? res.data[0] : (res?.data || null);
            if (item) {
                initialUrl = rawProcUrl;
            } else if (slug[0] && slug[0] !== dep) {
                res = await axios.get(`${CONFIG.API_BASE_URL}/new-procedures/getNewProceduresbyURL/${encodeURIComponent(initialUrl)}`, { timeout }).catch(() => null);
                item = Array.isArray(res?.data) ? res.data[0] : (res?.data || null);
            }
            initialData = item || null;
        } else if (initialRouteType === "diagnostic-detail" && initialUrl) {
            let res = await axios.get(`${CONFIG.API_BASE_URL}/api/diagnostics-pages/by-url?url=${encodeURIComponent(initialUrl)}`, { timeout }).catch(() => null);
            if (!res?.data?.PageData && slug[0] && slug[0] !== dep) {
                const rawDiagUrl = `/specialities/${slug[0]}/diagnostics/${third}/`;
                res = await axios.get(`${CONFIG.API_BASE_URL}/api/diagnostics-pages/by-url?url=${encodeURIComponent(rawDiagUrl)}`, { timeout }).catch(() => null);
            }
            initialData = res?.data?.PageData ? res.data : null;
        }
    } catch (err) {
        console.error("SSR error in specialities [...slug].js:", err.message);
    }

    return {
        props: {
            initialRouteType,
            initialDepartment: dep,
            initialTab,
            initialUrl,
            initialData,
            initialDoctors
        }
    };
}

export default function CenterOfExcellencePage({
    initialRouteType = null,
    initialDepartment = null,
    initialTab = null,
    initialUrl = null,
    initialData = null,
    initialDoctors = null
}) {
    const router = useRouter();
    const { slug } = router.query;
    const [routeType, setRouteType] = useState(initialRouteType);
    const [department, setDepartment] = useState(initialDepartment);
    const [tab, setTab] = useState(initialTab);
    const [url, setUrl] = useState(initialUrl);
    const [diagPageData, setDiagPageData] = useState(
        initialRouteType === "diagnostic-detail" ? initialData : null
    );
    const [diagLoading, setDiagLoading] = useState(false);
    const isMobile = useIsMobile();

    useEffect(() => {
        if (!slug) return;

        const rawSlug = Array.isArray(slug) ? slug : (slug ? [slug] : []);
        const cleanSlug = rawSlug
            .filter(s => typeof s === "string" && !s.startsWith("_gl=") && !s.includes("_gcl_"))
            .map(s => s.split("?")[0]);

        let dep = cleanSlug[0] || null;
        const second = cleanSlug[1] || null;
        const third = cleanSlug[2] || null;

        if (dep === "cardiothoracic-and-vascular-surgery-hospitals") {
            dep = "cardiothoracic-vascular-surgery";
        }
        if (dep === "medical-gastro-hospitals") {
            dep = "medical-gastroenterology";
        } else if (dep === "surgical-gastro-hospitals" || dep === "surgical-gastroenterology-hospitals") {
            dep = "surgical-gastroenterology";
        } else if (dep === "gynecology-hospitals" || dep === "gynecology") {
            dep = "gynaecology";
        } else if (dep === "pediatric-hospitals" || dep === "pediatrics") {
            dep = "paediatrics";
        }

        setDepartment(dep);

        if (!second) {
            setRouteType("coe-main");
            setTab("");
            return;
        }

        const validTabs = [
            "disease-and-treatment",
            "diagnostics",
            "procedures",
            "our-clinical-team",
        ];

        if (validTabs.includes(second) && !third) {
            setRouteType("coe-tab");
            setTab(second);
            return;
        }

        if (second === "disease-and-treatment" && third) {
            setRouteType("dat-detail");
            const rawUrl = `/specialities/${cleanSlug[0]}/disease-and-treatment/${third}/`;
            setUrl(initialRouteType === "dat-detail" && initialUrl ? initialUrl : rawUrl);
            return;
        }

        if (second === "procedures" && third) {
            setRouteType("procedure-detail");
            const rawUrl = `/specialities/${cleanSlug[0]}/procedures/${third}/`;
            setUrl(initialRouteType === "procedure-detail" && initialUrl ? initialUrl : rawUrl);
            return;
        }

        if (second === "diagnostics" && third) {
            setRouteType("diagnostic-detail");
            const fullUrl = `/specialities/${dep}/diagnostics/${third}/`;
            setUrl(fullUrl);
            if (initialRouteType === "diagnostic-detail" && initialData && initialUrl === fullUrl) {
                setDiagPageData(initialData);
                setDiagLoading(false);
            } else {
                setDiagLoading(true);
                axios
                    .get(`${CONFIG.API_BASE_URL}/api/diagnostics-pages/by-url?url=${encodeURIComponent(fullUrl)}`)
                    .then((res) => {
                        setDiagPageData(res?.data?.PageData ? res.data : null);
                    })
                    .catch(() => {
                        setDiagPageData(null);
                    })
                    .finally(() => {
                        setDiagLoading(false);
                    });
            }
            return;
        }

    }, [slug, initialRouteType, initialData, initialUrl]);

    const handleTabClick = (key) => {
        setTab(key);
        if (department === "cardiothoracic-vascular-surgery") {
            router.push(`/specialities/cardiothoracic-and-vascular-surgery-hospitals/${key ? `${key}/` : ""}`);
        } else if (department === "medical-gastroenterology") {
            router.push(`/specialities/medical-gastro-hospitals/${key ? `${key}/` : ""}`);
        } else if (department === "surgical-gastroenterology") {
            router.push(`/specialities/surgical-gastro-hospitals/${key ? `${key}/` : ""}`);
        } else if (department === "gynaecology") {
            router.push(`/specialities/gynecology-hospitals/${key ? `${key}/` : ""}`);
        } else if (department === "paediatrics") {
            router.push(`/specialities/pediatric-hospitals/${key ? `${key}/` : ""}`);
        } else {
            router.push(`/specialities/${department}/${key ? `${key}/` : ""}`);
        }
    };

    const tabs = [
        { name: "Overview", key: "" },
        { name: "Diseases and Treatment", key: "disease-and-treatment" },
        { name: "Diagnostics", key: "diagnostics" },
        { name: "Procedures", key: "procedures" },
        ...(department !== "mother-child-care" ? [{ name: "Doctors", key: "our-clinical-team" }] : []),
    ];

    const { title, image } = getDepartmentDetails(department);

    const isMatchingInitial = (targetTab) =>
        initialTab === targetTab && tab === targetTab && department === initialDepartment;

    const breadcrumbItems = [
        { label: "Home", href: "/" },
        { label: "Specialities", href: "/specialities/" },
        { label: title },
    ];

    // Robust fallback / SSR SEO meta so <title> and <meta description> are NEVER empty
    const pageSeoTitle =
        initialData?.seoDetails?.seoTitle ||
        initialData?.seoTitle ||
        (routeType === "coe-tab" && tab === "disease-and-treatment"
            ? `${title} Diseases and Treatments in Hyderabad | TX Hospitals`
            : routeType === "coe-tab" && tab === "diagnostics"
            ? `${title} Diagnostics in Hyderabad | TX Hospitals`
            : routeType === "coe-tab" && tab === "procedures"
            ? `${title} Procedures in Hyderabad | TX Hospitals`
            : routeType === "coe-tab" && tab === "our-clinical-team"
            ? `Best ${title} Doctors in Hyderabad | TX Hospitals`
            : `Best ${title} Hospital in Hyderabad | TX Hospitals`);

    const pageSeoDesc =
        initialData?.seoDetails?.metaDescription ||
        initialData?.metaDescription ||
        initialData?.dtdescription ||
        `Consult top ${title} specialists at TX Hospitals Hyderabad. Advanced diagnostics, treatments, and comprehensive care across Banjara Hills, Uppal, Kachiguda & Miyapur.`;

    const pageSeoKeywords =
        initialData?.seoDetails?.metaKeywords ||
        initialData?.metaKeywords ||
        `${title} in Hyderabad, best ${title} hospital, TX Hospitals ${title}`;

    if (!routeType) return (
        <>
            <Head>
                <title key="title">{pageSeoTitle}</title>
                <meta name="description" content={pageSeoDesc} key="description" />
            </Head>
            <div className="flex flex-row justify-center items-center mt-20 mb-4 gap-2">
                <div className="w-8 h-8 border-2 border-pink-700 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-pink-700 text-lg font-medium animate-pulse">
                    Loading...
                </div>
            </div>
        </>
    );

    if (routeType === "dat-detail") {
        return (
            <>
                <Head>
                    <title key="title">{pageSeoTitle}</title>
                    <meta name="description" content={pageSeoDesc} key="description" />
                    <meta name="keywords" content={pageSeoKeywords} key="keywords" />
                </Head>
                <SecondaryLayout>
                    <DTDDetailsPage url={url} initialData={initialData} />
                    <div className="mt-8 md:mt-12">
                        <OurLocations />
                    </div>
                </SecondaryLayout>
            </>
        );
    }

    if (routeType === "procedure-detail") {
        return (
            <>
                <Head>
                    <title key="title">{pageSeoTitle}</title>
                    <meta name="description" content={pageSeoDesc} key="description" />
                    <meta name="keywords" content={pageSeoKeywords} key="keywords" />
                </Head>
                <SecondaryLayout>
                    <ProcedureDetailsPage url={url} initialData={initialData} />
                    <div className="mt-8 md:mt-12">
                        <OurLocations />
                    </div>
                </SecondaryLayout>
            </>
        );
    }

    if (routeType === "diagnostic-detail") {
        return (
            <SecondaryLayout>
                {diagLoading ? (
                    <div className="flex flex-row justify-center items-center mt-20 mb-12 gap-2">
                        <div className="w-8 h-8 border-2 border-pink-700 border-t-transparent rounded-full animate-spin"></div>
                        <div className="text-pink-700 text-lg font-medium animate-pulse">
                            Loading...
                        </div>
                    </div>
                ) : diagPageData ? (
                    <DiagnosticPage diagnosticPageData={diagPageData} />
                ) : (
                    <div className="max-w-4xl mx-auto py-20 px-4 text-center text-gray-600">
                        Diagnostic page not found.
                    </div>
                )}
                <div className="mt-8 md:mt-12">
                    <OurLocations />
                </div>
            </SecondaryLayout>
        );
    }

    return (
        <>
            <Head>
                <title key="title">{pageSeoTitle}</title>
                <meta name="description" content={pageSeoDesc} key="description" />
                <meta name="keywords" content={pageSeoKeywords} key="keywords" />
            </Head>
            <SecondaryLayout>
                {!isMobile ? (
                    <div className="pt-4 pb-2 font-inter mx-[5%]">
                        <Breadcrumb items={breadcrumbItems} />
                        <h2 className="text-4xl font-bold text-pink-700 text-center">{title}</h2>
                        <img src={image} alt={title} className="w-full h-full mt-2" />
                        <motion.div
                            className="flex items-center justify-center gap-10 mx-[1%] mt-6"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
                            }}
                        >
                            {tabs.map(({ name, key }, index) => (
                                <motion.button
                                    key={key}
                                    onClick={() => handleTabClick(key)}
                                    className="relative w-auto border border-gray-800 font-semibold text-black text-2xl px-4 py-1 rounded-2xl overflow-hidden whitespace-nowrap"
                                    initial={false}
                                    animate={{ x: 0, opacity: 1 }}
                                >
                                    {tab === key && (
                                        <motion.div
                                            className="absolute inset-0 bg-pink-700"
                                            initial={{ x: "-100%" }}
                                            animate={{ x: "0%" }}
                                            transition={{ type: "tween", duration: 0.4 }}
                                        />
                                    )}
                                    <motion.span
                                        className={`relative text-lg ${tab === key ? "text-white" : "text-black"
                                            }`}
                                    >
                                        {name}
                                    </motion.span>
                                </motion.button>
                            ))}
                        </motion.div>
                        <AnimatePresence mode="wait">
                            {tab === "" && <COEOverview department={department} initialData={isMatchingInitial("") ? initialData : null} />}
                            {tab === "disease-and-treatment" && <DiseasesTreatments department={department} initialData={isMatchingInitial("disease-and-treatment") ? initialData : null} />}
                            {tab === "diagnostics" && <Diagnosties department={department} initialData={isMatchingInitial("diagnostics") ? initialData : null} />}
                            {tab === "procedures" && <Procedures department={department} initialData={isMatchingInitial("procedures") ? initialData : null} />}
                            {tab === "our-clinical-team" && <Doctors department={department} initialData={isMatchingInitial("our-clinical-team") ? initialData : null} initialDoctorsData={isMatchingInitial("our-clinical-team") ? initialDoctors : null} />}
                        </AnimatePresence>
                    </div>
                ) : (
                    <div className="pt-4 pb-2 px-4 font-inter">
                        <Breadcrumb items={breadcrumbItems} />
                        <h2 className="text-2xl font-bold text-pink-700 text-center">{title}</h2>
                        <img src={image} alt={title} className="w-full h-full" />
                        <motion.div
                            className="grid grid-cols-2 gap-2 m-2"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
                            }}
                        >
                            {tabs.map(({ name, key }, index) => (
                                <motion.button
                                    key={key}
                                    onClick={() => handleTabClick(key)}
                                    className={`relative border border-gray-800 font-semibold text-black text-sm px-1 py-1 rounded-2xl overflow-hidden 
                    ${tab === key ? "bg-pink-700 text-white" : ""}
                    ${index === tabs.length - 1 && tabs.length % 2 !== 0 ? "col-span-2 justify-self-center w-1/2" : ""}
                `}
                                    initial={false}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 120, damping: 15 }}
                                >
                                    <motion.span
                                        className={`relative ${tab === key ? "text-white" : "text-black"
                                            }`}
                                    >
                                        {name}
                                    </motion.span>
                                </motion.button>
                            ))}
                        </motion.div>
                        <AnimatePresence mode="wait">
                            {tab === "" && <COEOverview department={department} initialData={isMatchingInitial("") ? initialData : null} />}
                            {tab === "disease-and-treatment" && <DiseasesTreatments department={department} initialData={isMatchingInitial("disease-and-treatment") ? initialData : null} />}
                            {tab === "diagnostics" && <Diagnosties department={department} initialData={isMatchingInitial("diagnostics") ? initialData : null} />}
                            {tab === "procedures" && <Procedures department={department} initialData={isMatchingInitial("procedures") ? initialData : null} />}
                            {tab === "our-clinical-team" && <Doctors department={department} initialData={isMatchingInitial("our-clinical-team") ? initialData : null} initialDoctorsData={isMatchingInitial("our-clinical-team") ? initialDoctors : null} />}
                        </AnimatePresence>
                    </div>
                )}
                <div className="mt-8 md:mt-12">
                    <OurLocations />
                </div>
            </SecondaryLayout>
        </>
    );
}
