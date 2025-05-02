import React from "react";
import Link from "next/link";
import Image from "next/image";
import NavProfile from "./NavProfile";

// Navbar Component
const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 font-poppins w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-8 max-w-[1400px] mx-auto">
        <Link href="/">
          <Image
            src="/main/Rentwise.svg"
            alt="RentEase"
            width={100}
            height={100}
          />
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium">
            Home
          </Link>
          <Link href="/properties" className="text-sm font-medium">
            Properties
          </Link>
          <Link href="/#how-it-works" className="text-sm font-medium">
            How It Works
          </Link>
          <Link href="/#about" className="text-sm font-medium">
            About
          </Link>
          <Link href="/#contact" className="text-sm font-medium">
            Contact
          </Link>
        </nav>
       <NavProfile />
      </div>
    </header>
  );
};

export default Navbar;
