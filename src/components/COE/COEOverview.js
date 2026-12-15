"use client";
import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import sanitize from "@/utils/sanitize";
import axios from "axios";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { motion } from "framer-motion";
import CONFIG from "@/config";
import FAQSchema from "@/utils/FAQSchema";
import useIsMobile from "@/hooks/useIsMobile";
import DetailsForm from "@/components/COE/DetailsForm";
import BacklinkSection from "@/components/COE/BacklinkSection";
import countryOptions from "@/utils/countryOptions";
import ActionButtons from "@/components/Common/ActionButtons";

export default function COEOverview({ department: propDepartment, initialData = null }) {
    const router = useRouter();
    const contentRef = useRef(null);
    const { slug } = router.query;
    const department = propDepartment || slug?.[0] || null;
    const tab = slug?.[1] || "";
    const isMobile = useIsMobile();
    const [data, setData] = useState(initialData || null);
    const [loading, setLoading] = useState(!initialData);
    const [error, setError] = useState(null);
    const [activeIndex, setActiveIndex] = useState(null);
    const [country, setCountry] = useState("India");
    const [selectedCountry, setSelectedCountry] = useState(countryOptions[0]);
    const [blogs, setBlogs] = useState([]);
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const defaultCountry =
            country === "India"
                ? countryOptions.find((c) => c.name === "India")
                : countryOptions[1];
        setSelectedCountry(defaultCountry);
    }, [country]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (contentRef.current) {
            contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [department, tab]);

    const toggleFAQ = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    const getDepartment = (dept) => {
        const departmentMap = {
            "cardiac-sciences": "Cardiology",
            "neuro-sciences": "Neurology",
            "nephrology": "Nephrology",
            "urology": "Urology",
            "gastro-sciences": "Gastroenterology",
            "oncology": "Oncology",
            "orthopaedics": "Orthopedics",
            "internal-medicine": "Health Days",
            "mother-child-care": "Mother & Child",
            "anaesthesia-and-pain-management": "Healthcare",
            "dermatology-cosmetic-care": "Dermatology",
            "eye-ophthalmology": "Ophthalmology",
            "dental-and-maxillofacial-care": "Dental",
            "endocrinology": "Endocrinology",
            "transplant-medicine": "Transplant Specialist",
            "pulmonology": "Pulmonology",
            "robotics-science": "Pediatric",
            ent: "ENT",
            rheumatology: "Rheumatology",
            radiology: "Radiology",
        };
        return departmentMap[dept] || "Specialist";
    };

    useEffect(() => {
        if (!department) return;
        if (initialData && (!initialData.SK || initialData.SK === "CATEGORY#Overview")) {
            setData(initialData);
            setLoading(false);
            return;
        }
        setLoading(true);
        const fetchData = async () => {
            try {
                const endpoint = `${CONFIG.API_BASE_URL}/coe/getCategoryData/${department}/Overview`;
                const response = await axios.get(endpoint);
                setData(response.data);
                setError(null);
            } catch (err) {
                console.error("Fetch error:", err);
                setError("No data found!");
                setData(null);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [department, initialData]);

    useEffect(() => {
        const fetchAllBlogs = async () => {
            try {
                const endpoint = `${CONFIG.API_BASE_URL}/blogs/getBlogsList`;
                const response = await axios.get(endpoint);
                const sortedAndFilteredBlogs = response.data.Items?.filter(
                    (blog) => (blog.status ? blog.status === "active" : blog.enabled !== false) && blog.status !== "inactive" && blog.enabled !== false
                ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                const allCategories = sortedAndFilteredBlogs.flatMap(
                    (blog) => blog.categories || []
                );
                const uniqueCategories = [...new Set(allCategories)];
                setDepartments(uniqueCategories);
            } catch (err) {
                console.error("Error:", err);
            }
        };
        fetchAllBlogs();
    }, []);

    useEffect(() => {
        if (!department) return;
        const fetchBlogs = async () => {
            const category = getDepartment(department);
            try {
                const response = await axios.get(
                    `${CONFIG.API_BASE_URL}/blogs/getBlogsByCategory/${category}`
                );
                const sortedAndFilteredBlogs = response.data
                    ?.filter((blog) => (blog.status ? blog.status === "active" : blog.enabled !== false) && blog.status !== "inactive" && blog.enabled !== false)
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .slice(0, 3);
                setBlogs(sortedAndFilteredBlogs);
                setFilteredBlogs(sortedAndFilteredBlogs);
            } catch (err) {
                console.error("Error fetching blogs:", err);
            }
        };
        fetchBlogs();
    }, [department]);

    if (loading) {
        return (
            <div className="flex flex-row justify-center items-center mt-20 mb-4 gap-2">
                <div className="w-8 h-8 border-2 border-pink-700 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-pink-700 text-lg font-medium animate-pulse">
                    Loading...
                </div>
            </div>
        );
    }

    if (error)
        return (
            <p className="text-center p-4 text-lg text-pink-700 font-semibold">
                {error}
            </p>
        );

    const getDoctorName = (dept) => {
        const doctorMap = {
            "cardiac-sciences": "Cardiologist",
            "neuro-sciences": "Neurologist",
            "nephrology": "Nephrologist",
            "urology": "Urologist",
            "gastro-sciences": "Gastroenterologist",
            "oncology": "Oncologist",
            "orthopaedics": "Orthopaedic Surgeon",
            "internal-medicine": "Internal Medicine Specialist",
            "mother-child-care": "Gynecologist / Pediatrician",
            "anaesthesia-and-pain-management": "Anesthesiologist",
            "dermatology-cosmetic-care": "Dermatologist",
            "eye-ophthalmology": "Ophthalmologist",
            "dental-and-maxillofacial-care":
                "Dentist / Maxillofacial Surgeon",
            endocrinology: "Endocrinologist",
            "transplant-medicine": "Transplant Specialist",
            pulmonology: "Pulmonologist",
            "robotics-science": "Robotic Surgery Specialist",
            ent: "ENT Specialist",
            rheumatology: "Rheumatologist",
            radiology: "Radiologist",
        };
        return doctorMap[dept] || "Specialist";
    };

    const handleReadMore = (blog) => {
        if (!blog || !blog.url || !blog.url.trim() || blog.url === "#") return;
        router.push(`/${blog.url.replace(/^\/|\/$/g, "")}/`);
    };

    return (
        <>
            <Head>
                {data?.seoDetails?.seoTitle && <title key="title">{data.seoDetails.seoTitle}</title>}
                {data?.seoDetails?.metaDescription && (
                    <meta
                        name="description"
                        content={data.seoDetails.metaDescription}
                        key="description"
                    />
                )}
                {data?.seoDetails?.metaKeywords && (
                    <meta
                        name="keywords"
                        content={data.seoDetails.metaKeywords}
                        key="keywords"
                    />
                )}
            </Head>

            {!isMobile ? (
                <>
                    <div className="flex gap-5 p-5 font-inter">
                        {/* Left Side - API Data */}
                        <div
                            ref={contentRef}
                            className="w-[70%] hide-scrollbar flex-1 overflow-y-auto pr-4 max-h-[calc(100vh-40px)]"
                        >
                            {data?.extraFields?.map((field, index) => {
                                const getHeadingTag = () => {
                                    if (index === 0) return 'h1';
                                    if (index === 1 || index === 2) return 'h2';
                                    return 'h3';
                                };

                                const HeadingTag = getHeadingTag();

                                return (
                                    <div key={index}>
                                        <HeadingTag className={`text-pink-700 mb-2 font-bold ${index === 0 ? 'text-4xl' : index <= 2 ? 'text-2xl' : 'text-xl'
                                            }`}>
                                            {field.heading}
                                        </HeadingTag>
                                        <div
                                            className="text-gray-700 text-[18px] leading-relaxed"
                                            dangerouslySetInnerHTML={{
                                                __html: sanitize(
                                                    field.description.replace(/<ul>/g, '<ul class="list-disc ml-6">')
                                                )
                                            }}
                                        ></div>
                                    </div>
                                );
                            })}
                            <h2 className="text-2xl font-bold text-pink-700 mb-2">FAQs</h2>
                            <FAQSchema faqs={data?.faqs} />
                            <div className="text-gray-700 leading-relaxed">
                                <div className="space-y-4">
                                    {data?.faqs?.map((faq, index) => (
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
                                                    <p dangerouslySetInnerHTML={{ __html: faq.description }} />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="w-[30%] self-start flex-shrink-0">
                            <div className="border bg-gray-200 shadow-lg rounded-xl sticky top-5">
                                <p className="bg-pink-700 text-white text-lg text-center p-2 rounded-t-xl font-semibold">
                                    Talk to a {getDoctorName(department)} Doctor today!
                                </p>
                                <div className="p-4">
                                    <div className="flex px-6 gap-6">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="countryType"
                                                value="India"
                                                checked={country === "India"}
                                                onChange={() => setCountry("India")}
                                                className="h-4 w-4 accent-gray-700"
                                            />
                                            <span>India</span>
                                        </label>

                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="countryType"
                                                value="Other Countries"
                                                checked={country === "Other Countries"}
                                                onChange={() => setCountry("Other Countries")}
                                                className="h-4 w-4 accent-gray-700"
                                            />
                                            <span>Other Countries</span>
                                        </label>
                                    </div>

                                    <DetailsForm
                                        department={getDepartment(department)}
                                        selectedCountry={selectedCountry}
                                        setSelectedCountry={setSelectedCountry}
                                        isOtherCountry={country === "Other Countries"}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    {Array.isArray(filteredBlogs) && filteredBlogs.length > 0 && (
                        <>
                            <h2 className="text-3xl font-inter font-bold text-pink-700 mb-2">Blogs</h2>
                            <div className="w-full font-inter mx-auto p-4">
                                <div className="grid grid-cols-3 gap-6">
                                    {filteredBlogs.map((blog, index) => (
                                        <a key={index} href={blog.href} target="_blank" rel="noopener noreferrer" className="block">
                                            <div className="shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                                                <img loading="lazy"
                                                    src={blog.blogImage}
                                                    alt={blog.blogTitle}
                                                    className="w-full h-auto cursor-pointer"
                                                    onClick={() => handleReadMore(blog)}
                                                />
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                    {Array.isArray(data?.backlinkSchema) && data?.backlinkSchema?.length > 0 && (
                        <div className="w-full font-inter mx-auto p-4">
                            <BacklinkSection backlinkSchema={data?.backlinkSchema} />
                        </div>
                    )}
                </>
            ) : (
                <div className="p-2 font-inter">
                    <div className="pl-2">
                        {data?.extraFields?.map((field, index) => {
                            const getHeadingTag = () => {
                                if (index === 0 || index === 1 || index === 2) return 'h2';
                                return 'h3';
                            };

                            const HeadingTag = getHeadingTag();
                            return (
                                <div key={index}>
                                    <HeadingTag className={`text-pink-700 ${index === 0 ? 'text-xl' : index <= 2 ? 'text-lg' : 'text-base'
                                        } font-semibold flex items-center w-full`}>
                                        {field.heading}
                                    </HeadingTag>
                                    <div
                                        className="text-gray-700 text-sm leading-relaxed"
                                        dangerouslySetInnerHTML={{
                                            __html: sanitize(field.description.replace(/<ul>/g, '<ul class="list-disc ml-6">'))
                                        }}
                                    ></div>
                                </div>
                            )
                        })}
                        <ActionButtons onBookNow={() => setShowModal(true)} />
                        {/* Modal */}
                        {showModal && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                                <div className="w-full max-w-lg relative p-6">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="absolute top-2 right-2 text-white hover:text-pink-700 text-2xl font-bold"
                                    >
                                        &times;
                                    </button>
                                    <div className="bg-gray-300 rounded-lg shadow-lg border w-auto self-start flex-shrink-0">
                                        <p className="bg-pink-700 text-white text-sm text-center p-2 rounded-t-lg font-semibold">
                                            Talk to a {getDoctorName(department)} Doctor today!
                                        </p>
                                        <div className="p-2">
                                            <div className="flex px-3 gap-6">
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="countryType"
                                                        value="India"
                                                        checked={country === "India"}
                                                        onChange={() => setCountry("India")}
                                                        className="h-4 w-4 accent-gray-700"
                                                    />
                                                    <span className="text-sm">India</span>
                                                </label>

                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="countryType"
                                                        value="Other Countries"
                                                        checked={country === "Other Countries"}
                                                        onChange={() => setCountry("Other Countries")}
                                                        className="h-4 w-4 accent-gray-700"
                                                    />
                                                    <span className="text-sm">Other Countries</span>
                                                </label>
                                            </div>

                                            <DetailsForm
                                                department={getDepartment(department)}
                                                selectedCountry={selectedCountry}
                                                setSelectedCountry={setSelectedCountry}
                                                isOtherCountry={country === "Other Countries"}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <h2 className="text-xl font-bold text-pink-700 mb-2">FAQs</h2>
                        <FAQSchema faqs={data?.faqs} />
                        <div className="text-gray-700 leading-relaxed">
                            <div className="space-y-4">
                                {data?.faqs?.map((faq, index) => (
                                    <div
                                        key={index}
                                        className={`border-2 rounded-lg ${activeIndex === index
                                            ? "border-pink-600"
                                            : "border-pink-300"
                                            }`}
                                    >
                                        <button
                                            className={`w-full p-1 flex justify-between items-center text-sm text-left font-medium ${activeIndex === index ? "text-white border-b bg-pink-600 border-white" : "text-pink-600"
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
                                            <div className="p-4 text-black text-sm">
                                                <p dangerouslySetInnerHTML={{ __html: faq.description }} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {Array.isArray(filteredBlogs) && filteredBlogs.length > 0 && (
                        <>
                            <h2 className="text-2xl font-bold text-pink-700 mb-2">Blogs</h2>
                            <div className="w-full p-2">
                                <div className="grid grid-cols-2 gap-4">
                                    {filteredBlogs.map((blog, index) => (
                                        <a key={index} href={blog.href} target="_blank" rel="noopener noreferrer" className="block">
                                            <div className="shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                                                <img loading="lazy"
                                                    src={blog.blogImage}
                                                    alt={blog.blogTitle}
                                                    className="w-full h-auto cursor-pointer"
                                                    onClick={() => handleReadMore(blog)}
                                                />
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                    {Array.isArray(data?.backlinkSchema) && data?.backlinkSchema?.length > 0 && (
                        <div className="w-full p-2">
                            <BacklinkSection backlinkSchema={data?.backlinkSchema} />
                        </div>
                    )}
                </div>
            )}
        </>
    );
}