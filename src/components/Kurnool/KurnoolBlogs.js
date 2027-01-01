import React from "react";
import BranchBlogsSection from "@/components/Blogs/BranchBlogsSection";

export default function KurnoolBlogs({ initialBlogs = [] }) {
  return (
    <BranchBlogsSection
      location="Kurnool"
      maxCards={3}
      initialBlogs={initialBlogs}
    />
  );
}
