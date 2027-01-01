import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import SecondaryLayout from "@/components/Layouts/SecondaryLayout";
import BranchSOPage from "@/components/BranchSO/BranchSOPage";
import DiagnosticPage from "@/components/DiagnosticsPage/DiagnosticPage";
import BranchSpecialityPageView from "@/components/BranchSpecialityLanding/BranchSpecialityPageView";
import {
  buildFullPath,
  resolveMultiSegmentByUrl,
} from "@/utils/multiSegmentResolver";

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
    context.res.setHeader(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=300"
    );
  }

  try {
    const resolved = await resolveMultiSegmentByUrl(fullPath, { timeout: 5000 });
    if (resolved) {
      return {
        props: {
          initialType: resolved.type,
          initialData: resolved.data,
          fullPath,
        },
      };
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

export default function MultiSegmentDynamicPage({
  initialType,
  initialData,
  fullPath,
  prefixOverride,
}) {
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

    const targetPath =
      fullPath ||
      buildFullPath(prefixOverride || router.query?.url, router.query?.slug);
    if (!targetPath) return;

    let cancelled = false;
    const resolveClient = async () => {
      setLoading(true);
      try {
        const resolved = await resolveMultiSegmentByUrl(targetPath);
        if (!cancelled && resolved) {
          setType(resolved.type);
          setData(resolved.data);
          setLoading(false);
          return;
        }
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
  }, [initialType, initialData, fullPath, prefixOverride, router]);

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

  if (type === "branch-speciality" && data) {
    return <BranchSpecialityPageView pageData={data} fullPath={fullPath} />;
  }

  return null;
}
