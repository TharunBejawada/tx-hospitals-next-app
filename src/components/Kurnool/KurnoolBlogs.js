import React from "react";
import styles from "./Kurnool.module.css";

const FALLBACK_BLOGS = [
  {
    href: "https://txhospitals.in/kidney-transplant-vs-dialysis/",
    image: "/assets/Kurnool/blog-1.jpg",
    category: "Kidney Care",
    readTime: "6 min read",
    title: "Kidney Transplant vs Dialysis: Which Treatment Is Right for You?",
    dateTime: "2026-11-25",
    dateText: "25 Nov 2026",
  },
  {
    href: "https://txhospitals.in/paediatric-liver-transplant-when-do-children-need-a-new-liver/",
    image: "/assets/Kurnool/blog-2.jpg",
    category: "Liver Care",
    readTime: "6 min read",
    title: "Paediatric Liver Transplant: When Do Children Need a New Liver?",
    dateTime: "2026-11-23",
    dateText: "23 Nov 2026",
  },
  {
    href: "https://txhospitals.in/who-can-donate-a-kidney/",
    image: "/assets/Kurnool/blog-3.jpg",
    category: "Kidney Donation",
    readTime: "6 min read",
    title: "Who Can Donate a Kidney? Understanding Kidney Donor Eligibility",
    dateTime: "2026-11-03",
    dateText: "3 Nov 2026",
  },
];

export default function KurnoolBlogs({
  initialBlogs = [],
  subtitle = "Easy-to-read advice on kidney and liver health from TX Hospitals.",
}) {
  const blogs =
    initialBlogs && initialBlogs.length > 0
      ? initialBlogs.slice(0, 3).map((b, idx) => ({
          href: b.url ? `/${b.url.replace(/^\/+/, "")}/` : "/blog/",
          image: b.featuredImage || b.image || `/assets/Kurnool/blog-${(idx % 3) + 1}.jpg`,
          category: b.category || "Health Care",
          readTime: b.readTime || "5 min read",
          title: b.title || "Health Article",
          dateTime: b.createdAt ? String(b.createdAt).slice(0, 10) : "2026-11-01",
          dateText: b.createdAt
            ? new Date(b.createdAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "Recent",
        }))
      : FALLBACK_BLOGS;

  return (
    <section className={`${styles.band} ${styles.blogsSection}`} id="blogs">
      <div className={styles.w}>
        <div className={styles.head}>
          <h2>
            Health <em>Blogs</em>
          </h2>
          <p>{subtitle}</p>
        </div>

        <ul className={styles.blogs}>
          {blogs.map((blog) => (
            <li key={blog.title}>
              <a href={blog.href}>
                <img
                  src={blog.image}
                  width={800}
                  height={419}
                  loading="lazy"
                  alt={blog.title}
                />
                <div className={styles.tb}>
                  <div className={styles.ro2}>
                    <span className={styles.pill}>{blog.category}</span>
                    <span className={styles.rd}>
                      <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {blog.readTime}
                    </span>
                  </div>
                  <h3>{blog.title}</h3>
                  <div className={`${styles.ro2} ${styles.ft}`}>
                    <time dateTime={blog.dateTime}>{blog.dateText}</time>
                    <b>
                      Read More{" "}
                      <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </b>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <div className={`${styles.acts} ${styles.all}`}>
          <a className={`${styles.btn} ${styles.btnO}`} href="https://txhospitals.in/blog/">
            View All Blogs
          </a>
        </div>
      </div>
    </section>
  );
}
