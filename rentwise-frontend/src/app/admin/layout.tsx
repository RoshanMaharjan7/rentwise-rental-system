import Sidebar from "@/components/admin/Sidebar";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-[#F5F5F5] min-h-screen">
      <Sidebar />
      <div className="ml-[280px] px-10 py-10">{children}</div>
    </main>
  );
};

export default Layout;
