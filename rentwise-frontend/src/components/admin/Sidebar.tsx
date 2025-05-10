"use client";

import Link from "next/link";
import React from "react";
import Image from "next/image";
import { Building2, CircleHelp, NotebookText, Users } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="bg-white h-screen w-[280px] font-poppins fixed top-0 left-0 px-4 py-10">
      <Link href="/" className="flex items-center justify-center">
        <Image
          src="/main/Rentwise.svg"
          alt="RentEase"
          width={100}
          height={100}
        />
      </Link>

      <nav className="flex flex-col gap-4 py-20">
        <Link
          href="/admin/users"
          className={cn(
            " flex items-center text-black px-4 py-2 gap-4 font-medium rounded-md",
            pathname == "/admin/users" && "bg-theme text-white"
          )}
        >
          <Users size={20} />
          Users
        </Link>
        <Link
          href="/admin/properties"
          className={cn(
            " flex items-center text-black px-4 py-2 gap-4 font-medium rounded-md",
            pathname == "/admin/properties" && "bg-theme text-white"
          )}
        >
          <Building2 size={20} />
          Properties
        </Link> 
        <Link
          href="/admin/agreements"
          className={cn(
            " flex items-center text-black px-4 py-2 gap-4 font-medium rounded-md",
            pathname == "/admin/agreements" && "bg-theme text-white"
          )}
        >
          <NotebookText size={20} />
          Agreements
        </Link>
        <Link
          href="/admin/queries"
          className={cn(
            " flex items-center text-black px-4 py-2 gap-4 font-medium rounded-md",
            pathname == "/admin/queries" && "bg-theme text-white"
          )}
        >
          <CircleHelp size={20} />
          Queries
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
