import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import CONFIG from "@/config";
import SecondaryLayout from "@/components/Layouts/SecondaryLayout";
import BranchSOPage from "@/components/BranchSO/BranchSOPage";
import DiagnosticPage from "@/components/DiagnosticsPage/DiagnosticPage";

function buildFullPath(url, slug) {
    const parts = [url, ...(Array.isArray(slug) ? slug : slug ? [slug] : [])]
        .filter((s) => typeof s === "string" && s.trim() !== "" && !s.startsWith("_gl=") && !s.includes("_gcl_"))
        .map((s) => s.split("?")[0].replace(/^\/+|\/+$/g, ""))
        .filter(Boolean);
    return parts.length > 0 ? `/${parts.join("/")}/` : "";
}

export async function getServerSideProps(context) {
    const { url, slug } = context.params || {};
    const fullPath = buildFullPath(url, slug);

    if (!fullPath || fullPath.includes("[") || fullPath.includes("]")) {
        return {
            redirect: {
                destination: "/",
                permanent: false,
            },
        };
    }

    if (context.res) {
        context.res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    }

    try {
        // 1. Check Branch-wise SO Landing Pages
        try {
            const branchSoRes = await axios.get(
                `${CONFIG.API_BASE_URL}/api/so-landing-pages/by-url?url=${encodeURIComponent(fullPath)}`,
                { timeout: 5000 }
            );
            if (branchSoRes?.data?.PageData) {
                return {
                    props: {
                        initialType: "branch-so",
                        initialData: branchSoRes.data,
                        fullPath,
                    },
                };
            }
        } catch (_) {
            // 404 expected if not a branch SO page
        }

        // 2. Check Diagnostic Pages
        try {
            const diagRes = await axios.get(
                `${CONFIG.API_BASE_URL}/api/diagnostics-pages/by-url?url=${encodeURIComponent(fullPath)}`,
                { timeout: 5000 }
            );
            if (diagRes?.data?.PageData) {
                return {
                    props: {
                        initialType: "diagnostic-page",
                        initialData: diagRes.data,
                        fullPath,
                    },
                };
            }
        } catch (_) {
            // 404 expected if not a diagnostic page
        }

        return {
            redirect: {
                destination: "/",
                permanent: false,
            },
        };
    } catch (error) {
        console.error("Multi-segment SSR Error:", error.message);
        return {
            props: {
                initialType: null,
                initialData: null,
                fullPath,
            },
        };
    }
}

export default function MultiSegmentDynamicPage({ initialType, initialData, fullPath }) {
    const router = useRouter();
    const [loading, setLoading] = useState(!initialData);
    const [type, setType] = useState(initialType || null);
    const [data, setData] = useState(initialData || null);

    useEffect(() => {
        if (initialData && initialType) {
            setType(initialType);
            setData(initialData);
            setLoading(false);
            return;
        }

        const targetPath = fullPath || buildFullPath(router.query?.url, router.query?.slug);
        if (!targetPath) return;

        let cancelled = false;
        const resolveClient = async () => {
            setLoading(true);
            try {
                try {
                    const branchSoRes = await axios.get(
                        `${CONFIG.API_BASE_URL}/api/so-landing-pages/by-url?url=${encodeURIComponent(targetPath)}`
                    );
                    if (!cancelled && branchSoRes?.data?.PageData) {
                        setType("branch-so");
                        setData(branchSoRes.data);
                        setLoading(false);
                        return;
                    }
                } catch (_) {}

                try {
                    const diagRes = await axios.get(
                        `${CONFIG.API_BASE_URL}/api/diagnostics-pages/by-url?url=${encodeURIComponent(targetPath)}`
                    );
                    if (!cancelled && diagRes?.data?.PageData) {
                        setType("diagnostic-page");
                        setData(diagRes.data);
                        setLoading(false);
                        return;
                    }
                } catch (_) {}

                if (!cancelled) {
                    router.replace("/");
                }
            } catch (_) {
                if (!cancelled) {
                    router.replace("/");
                }
            }
        };

        resolveClient();
        return () => {
            cancelled = true;
        };
    }, [initialType, initialData, fullPath, router.query?.url, router.query?.slug]);

    if (loading) {
        return (
            <SecondaryLayout>
                <div className="flex flex-row justify-center items-center mt-20 mb-12 gap-2">
                    <div className="w-8 h-8 border-2 border-pink-700 border-t-transparent rounded-full animate-spin"></div>
                    <div className="text-pink-700 text-lg font-medium animate-pulse">
                        Loading...
                    </div>
                </div>
            </SecondaryLayout>
        );
    }

    if (type === "branch-so" && data) {
        return (
            <SecondaryLayout>
                <BranchSOPage soPageData={data} />
            </SecondaryLayout>
        );
    }

    if (type === "diagnostic-page" && data) {
        return (
            <SecondaryLayout>
                <DiagnosticPage diagnosticPageData={data} />
            </SecondaryLayout>
        );
    }

    return null;
}
