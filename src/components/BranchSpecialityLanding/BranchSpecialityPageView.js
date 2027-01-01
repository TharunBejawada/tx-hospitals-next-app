import React from "react";
import Head from "next/head";
import SecondaryLayout from "@/components/Layouts/SecondaryLayout";
import HeroSection from "@/components/BranchSpecialityLanding/HeroSection";
import TreatmentsSection from "@/components/BranchSpecialityLanding/TreatmentsSection";
import ConditionsTreatedSection from "@/components/BranchSpecialityLanding/ConditionsTreatedSection";
import SpecialistsSection from "@/components/BranchSpecialityLanding/SpecialistsSection";
import DiagnosticsAndWhenToSeeSection from "@/components/BranchSpecialityLanding/DiagnosticsAndWhenToSeeSection";
import CTASection from "@/components/BranchSpecialityLanding/CTASection";
import FAQSection from "@/components/BranchSpecialityLanding/FAQSection";
import BranchBlogsSection from "@/components/Blogs/BranchBlogsSection";
import { getBranchData } from "@/utils/branchLocationData";
import Breadcrumb from "@/components/Common/Breadcrumb";
import LocalitySchema from "@/utils/LocalitySchema";

export default function BranchSpecialityPageView({ pageData, fullPath = "" }) {
  const content = pageData?.PageData || {};
  const rawLocation = pageData?.Location || "kurnool";
  const locationSlug = String(rawLocation).trim().toLowerCase().replace(/\s+/g, "-");
  const rawSpec = pageData?.SpecialityName || "Specialty";
  const specSlug = String(rawSpec).trim().toLowerCase().replace(/\s+/g, "-");

  const branch = getBranchData(locationSlug);
  const blogLocation = branch.blogLocation || rawLocation;
  const formattedLocName = branch.displayName || rawLocation;

  const canonicalPageUrl =
    pageData?.PageUrl || content?.seo?.url || content?.seo?.Url || fullPath || "/";

  const defaultTitle = `${rawSpec} at TX Hospitals ${formattedLocName}`;
  const defaultDescription = `Expert ${rawSpec} care at TX Hospitals ${formattedLocName}.`;

  const locHref =
    locationSlug === "kurnool"
      ? "/india/andhra-pradesh/kurnool/"
      : `/${locationSlug}/`;
  const specLandingHref =
    locationSlug === "kurnool"
      ? "/india/andhra-pradesh/kurnool/specialties/"
      : `/${locationSlug}/specialties/`;

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: formattedLocName, href: locHref },
    { label: "Specialties", href: specLandingHref },
    { label: rawSpec },
  ];

  return (
    <>
      <Head>
        <title>{content?.seo?.title || defaultTitle}</title>
        <meta
          name="description"
          content={content?.seo?.metaDescription || defaultDescription}
          key="description"
        />
        {content?.seo?.keywords && (
          <meta name="keywords" content={content.seo.keywords} key="keywords" />
        )}
        <link
          rel="canonical"
          href={`https://txhospitals.in${canonicalPageUrl.startsWith("/") ? canonicalPageUrl : `/${canonicalPageUrl}`}`}
        />
      </Head>

      <LocalitySchema
        location={locationSlug}
        speciality={rawSpec}
        pageTitle={content?.seo?.title || defaultTitle}
        description={content?.seo?.metaDescription || defaultDescription}
        pageUrl={canonicalPageUrl}
      />

      <SecondaryLayout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
          <Breadcrumb items={breadcrumbItems} />
        </div>
        <main className="w-full bg-white font-['Poppins']">
          <HeroSection pageData={content} location={locationSlug} speciality={specSlug} />

          {content.treatments && <TreatmentsSection data={content.treatments} />}

          {content.conditionsTreated && (
            <ConditionsTreatedSection data={content.conditionsTreated} />
          )}

          <SpecialistsSection
            data={content.specialists || null}
            location={locationSlug}
            speciality={specSlug}
          />

          {(content.diagnostics || content.whenToSee) && (
            <DiagnosticsAndWhenToSeeSection
              diagnostics={content.diagnostics}
              whenToSee={content.whenToSee}
              speciality={specSlug}
            />
          )}

          {content.cta && <CTASection data={content.cta} />}

          <BranchBlogsSection location={blogLocation} maxCards={3} />

          {content.faqs && <FAQSection data={content.faqs} location={locationSlug} />}
        </main>
      </SecondaryLayout>
    </>
  );
}
