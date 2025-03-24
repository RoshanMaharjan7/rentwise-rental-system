import React from "react";
import Navbar from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";

// Main Layout Component
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
      {children}
      {/* Footer */}
      <Footer />
    </>
  );
};

export default Layout;
