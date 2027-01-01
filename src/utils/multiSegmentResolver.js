import axios from "axios";
import CONFIG from "@/config";

export function buildFullPath(prefix, slug) {
  const parts = [prefix, ...(Array.isArray(slug) ? slug : slug ? [slug] : [])]
    .filter(
      (s) =>
        typeof s === "string" &&
        s.trim() !== "" &&
        !s.startsWith("_gl=") &&
        !s.includes("_gcl_")
    )
    .map((s) => s.split("?")[0].replace(/^\/+|\/+$/g, ""))
    .filter(Boolean);
  return parts.length > 0 ? `/${parts.join("/")}/` : "";
}

export async function resolveMultiSegmentByUrl(fullPath, { timeout } = {}) {
  const opts = timeout ? { timeout } : undefined;
  const encoded = encodeURIComponent(fullPath);

  // 1. Branch-wise SO Landing Pages
  try {
    const branchSoRes = await axios.get(
      `${CONFIG.API_BASE_URL}/api/so-landing-pages/by-url?url=${encoded}`,
      opts
    );
    if (branchSoRes?.data?.PageData) {
      return { type: "branch-so", data: branchSoRes.data };
    }
  } catch (_) {}

  // 2. Diagnostic Pages
  try {
    const diagRes = await axios.get(
      `${CONFIG.API_BASE_URL}/api/diagnostics-pages/by-url?url=${encoded}`,
      opts
    );
    if (diagRes?.data?.PageData) {
      return { type: "diagnostic-page", data: diagRes.data };
    }
  } catch (_) {}

  // 3. Branch-wise Speciality Landing Pages
  try {
    const specRes = await axios.get(
      `${CONFIG.API_BASE_URL}/api/speciality-landing-pages/by-url?url=${encoded}`,
      opts
    );
    if (specRes?.data?.PageData) {
      return { type: "branch-speciality", data: specRes.data };
    }
  } catch (_) {}

  return null;
}
