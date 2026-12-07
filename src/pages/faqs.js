import React, { useState } from 'react';
import Head from "next/head";
import SecondaryLayout from '@/components/Layouts/SecondaryLayout';
import useIsMobile from '@/hooks/useIsMobile';
import sanitize from "@/utils/sanitize";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { faqs } from '@/utils/faqsData';
import FAQSchema from '@/utils/FAQSchema';
import Breadcrumb from '@/components/Common/Breadcrumb';

export default function FAQs() {

    const isMobile = useIsMobile();
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <>
            <Head>
                <title>TX Hospitals FAQs | Appointments, Insurance & Packages</title>
                <meta name="description" content="Answers to common questions about TX Hospitals, Hyderabad: appointments, health packages, Mediclaim, lab reports, parking & more. Call 09144514459 today." />
                <meta name="keywords" content="TX Hospitals FAQs, TX Hospitals Hyderabad FAQs, TX Hospitals appointment booking, book doctor appointment online TX Hospitals, TX Hospitals health checkup packages, TX Hospitals Mediclaim, TX Hospitals insurance, TX Hospitals tariff list, TX Hospitals lab reports, TX Hospitals parking, TX Hospitals walk-in consultation, TX Hospitals patient registration" />
            </Head>
            <SecondaryLayout>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
                    <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQs" }]} />
                </div>
                {isMobile ? (
                    <div className="mt-2 font-inter mb-2">
                        <h1 className="text-xl p-1 font-bold text-pink-700">TX Hospitals FAQs: Appointments, Insurance and Patient Services</h1>
                        <FAQSchema faqs={faqs} />
                        <div className="text-gray-700 p-1 leading-relaxed">
                            <div className="space-y-2">
                                {faqs.map((faq, index) => (
                                    <div
                                        key={index}
                                        className={`border-2 rounded-lg ${activeIndex === index
                                            ? "border-pink-600"
                                            : "border-pink-300"
                                            }`}
                                    >
                                        <button
                                            className={`w-full p-1 flex justify-between items-center text-left font-medium ${activeIndex === index ? "text-white border-b bg-pink-600 border-white" : "text-pink-600"
                                                }`}
                                            onClick={() => toggleFAQ(index)}
                                        >
                                            {faq.question}
                                            {activeIndex === index ? (
                                                <FaChevronDown className="text-white" />
                                            ) : (
                                                <FaChevronUp className="text-pink-600" />
                                            )}
                                        </button>
                                        {activeIndex === index && (
                                            <div className="p-2 text-black">
                                                <p
                                                    dangerouslySetInnerHTML={{
                                                        __html: sanitize(faq.answer.replace(/<ul>/g, '<ul class="list-disc ml-6">').replace(/<ol>/g, '<ol class="list-decimal ml-6">'))
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="mt-5 px-10 font-inter mb-2">
                        <h1 className="text-3xl p-2 font-bold text-pink-700">TX Hospitals FAQs: Appointments, Insurance and Patient Services</h1>
                        <FAQSchema faqs={faqs} />
                        <div className="text-gray-700 p-4 leading-relaxed">
                            <div className="space-y-4">
                                {faqs.map((faq, index) => (
                                    <div
                                        key={index}
                                        className={`border-2 rounded-lg ${activeIndex === index
                                            ? "border-pink-600"
                                            : "border-pink-300"
                                            }`}
                                    >
                                        <button
                                            className={`w-full p-4 flex justify-between items-center text-left font-medium ${activeIndex === index ? "text-white border-b bg-pink-600 border-white" : "text-pink-600"
                                                }`}
                                            onClick={() => toggleFAQ(index)}
                                        >
                                            {faq.question}
                                            {activeIndex === index ? (
                                                <FaChevronDown className="text-white" />
                                            ) : (
                                                <FaChevronUp className="text-pink-600" />
                                            )}
                                        </button>
                                        {activeIndex === index && (
                                            <div className="p-4 text-black">
                                                <p
                                                    dangerouslySetInnerHTML={{
                                                        __html: sanitize(faq.answer.replace(/<ul>/g, '<ul class="list-disc ml-6">').replace(/<ol>/g, '<ol class="list-decimal ml-6">'))
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </SecondaryLayout>
        </>
    );
}