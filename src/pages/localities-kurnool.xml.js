import { generateXML, apiUrl } from "../utils/sitemap";
import axios from "axios";

const baseRoutes = [
    "/india/andhra-pradesh/kurnool/",
    "/india/andhra-pradesh/kurnool/specialties/",
];

export async function getServerSideProps({ res }) {
    let routes = [...baseRoutes];

    try {
        const response = await axios.get(`${apiUrl}/api/specialities/Kurnool`, {
            timeout: 10000,
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
            },
        });
        let data = response.data;

        if (data && !Array.isArray(data) && Array.isArray(data.value)) {
            data = data.value;
        }

        const dynamicRoutes = (Array.isArray(data) ? data : [])
            .map((item) => item?.LandingPageUrl)
            .filter(Boolean);

        routes = Array.from(new Set([...baseRoutes, ...dynamicRoutes]));
    } catch (error) {
        console.error("Error generating localities-kurnool sitemap:", error.message);
        routes = [...baseRoutes];
    }

    res.setHeader("Content-Type", "text/xml");
    res.setHeader(
        "Cache-Control",
        "public, s-maxage=86400, stale-while-revalidate"
    );
    res.write(generateXML(routes));
    res.end();

    return {
        props: {},
    };
}

export default function SiteMap() { }
