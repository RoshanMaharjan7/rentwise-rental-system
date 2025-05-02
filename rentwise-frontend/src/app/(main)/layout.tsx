import React from "react";
import Navbar from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";
import { UserProvider } from "@/providers/UserProvider";

// Main Layout Component
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <UserProvider>
        {/* Navbar */}
        <Navbar />
        {/* Main Content */}
        {children}
        {/* Footer */}
        <Footer />
      </UserProvider>
    </>
  );
};

export default Layout;
