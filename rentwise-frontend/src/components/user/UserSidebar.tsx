"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const UserSidebar = () => {
  const pathname = usePathname();
  const isActive = (path: string) =>
    pathname === path ? "bg-theme/30" : "border-2 border-[#E4E4E7] hover:bg-theme/10";
  return (
    <nav className="min-w-[300px] hidden h-fit mt-12 lg:flex flex-col gap-4 border-2 border-[#E4E4E7] rounded-lg py-6 px-6">
      <Link
        href="/profile"
        className={cn(
          "text-sm font-semibold text-theme text-center py-2 rounded-full",
          isActive("/profile")
        )}
      >
        My Profile
      </Link>
      <Link
        href="/my-properties"
        className={cn(
          "text-sm font-semibold text-theme text-center py-2 rounded-full",
          isActive("/my-properties")
        )}
      >
        My Properties
      </Link>
      <Link
        href="/bookings"
        className={cn(
          "text-sm font-semibold text-theme text-center py-2 rounded-full",
          isActive("/bookings")
        )}
      >
        Booking
      </Link>
      <Link
        href="/appointments"
        className={cn(
          "text-sm font-semibold text-theme text-center py-2 rounded-full",
          isActive("/appointments")
        )}
      >
        Appointments
      </Link>
      <Link
        href="/payments"
        className={cn(
          "text-sm font-semibold text-theme text-center py-2 rounded-full",
          isActive("/payments")
        )}
      >
        Payments
      </Link>
    </nav>
  );
};

export default UserSidebar;
