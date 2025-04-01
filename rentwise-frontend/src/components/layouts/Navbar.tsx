import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import { Building } from "lucide-react";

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
          <Link href="#how-it-works" className="text-sm font-medium">
            How It Works
          </Link>
          <Link href="#about" className="text-sm font-medium">
            About
          </Link>
          <Link href="#contact" className="text-sm font-medium">
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-4 ">
          <Link
            href="/properties/list"
            className="text-sm flex items-center gap-2 hover:underline font-medium"
          >
            <Building className="w-4 h-4" />
            List your property
          </Link>
          {/* Auth Changes Left */}
          <Link href="/auth/login">
            <Button>Login</Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
