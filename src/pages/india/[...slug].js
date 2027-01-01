import MultiSegmentDynamicPage from "@/pages/[url]/[...slug]";
import {
  buildFullPath,
  resolveMultiSegmentByUrl,
} from "@/utils/multiSegmentResolver";

export async function getServerSideProps(context) {
  const { slug } = context.params || {};
  const fullPath = buildFullPath("india", slug);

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
    console.error("India multi-segment SSR Error:", error.message);
    return {
      props: {
        initialType: null,
        initialData: null,
        fullPath,
      },
    };
  }
}

export default function IndiaDynamicPage(props) {
  return <MultiSegmentDynamicPage {...props} prefixOverride="india" />;
}
