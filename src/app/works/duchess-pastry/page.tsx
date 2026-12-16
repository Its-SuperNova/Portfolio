import React from "react";
import { Metadata } from "next";
import FloatingDock from "@/dock/dock";
import Sidebar from "@/components/sidebar";
import BrandHeader from "@/components/BrandHeader";
import SlidingImages from "@/components/Projects";
import Footer from "@/components/Footer";
import DuchessContent from "./components/DuchessContent";

export const metadata: Metadata = {
  title: "Duchess Pastry - Case Study",
  description:
    "How I designed and developed a complete e-commerce platform for Duchess Pastry, with a customer storefront for browsing, ordering, paying and tracking, and an admin portal for managing products and orders.",
  openGraph: {
    title: "Duchess Pastry - Case Study | Ashwin Chandrasekar (Ashhhh)",
    description:
      "How I designed and developed a complete e-commerce platform for Duchess Pastry, with a customer storefront and an admin portal.",
    url: "https://ashhhh-portfolio.vercel.app/works/duchess-pastry",
  },
};

const PAGE_BACKGROUND = "#F0F1FA";

const DuchessPastryPage = () => {
  return (
    <div
      className="min-h-screen overflow-x-clip"
      style={{ backgroundColor: PAGE_BACKGROUND }}
    >
      <BrandHeader />
      <Sidebar />
      <FloatingDock />
      <DuchessContent />
      <SlidingImages backgroundColor={PAGE_BACKGROUND} />
      <Footer />
    </div>
  );
};

export default DuchessPastryPage;
