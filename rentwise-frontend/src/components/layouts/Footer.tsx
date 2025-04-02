import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

// Footer Component
export function Footer() {
  return (
    <footer className="w-full bg-theme border-t  text-white font-poppins">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 gap-y-8 md:gap-8 px-4 py-6 sm:px-8 max-w-[1400px] mx-auto">
        <div className="col-span-1 space-y-2">
          <h3 className="text-lg font-semibold">About Us</h3>
          <p className="text-sm">
            Rentwise was founded with a simple goal: to transform the rental
            experience
          </p>
        </div>

        <div className="col-span-1 space-y-2">
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <ul className="text-sm space-y-2">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/properties">Properties</Link>
            </li>
            <li>
              <Link href="/#how-it-works">How it Works</Link>
            </li>
            <li>
              <Link href="/#about">About</Link>
            </li>
            <li>
              <Link href="/#contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="col-span-1 space-y-2">
          <h3 className="text-lg font-semibold">Contact Us</h3>
          <p className="text-sm">Email: info@rentwise.com</p>
          <p className="text-sm">Phone: +977-9748256789</p>
          <p className="text-sm">Address: Naxal, Bhagwati Marg, Kathmandu</p>
        </div>

        <div className="col-span-1 space-y-2">
          <h3 className="text-lg font-semibold">Follow Us</h3>
          <Link href="/" className="flex items-center gap-2 text-sm">
            <FaFacebook className="text-2xl" />
            Facebook
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm">
            <FaInstagram className="text-2xl" />
            Instagram
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm">
            <FaTwitter className="text-2xl" />
            Twitter
          </Link>

          <Link href="/" className="flex items-center gap-2 text-sm">
            <FaWhatsapp className="text-2xl" />
            Whatsapp
          </Link>
        </div>
      </div>
      <div className="container flex flex-col items-center justify-center gap-4 border-t py-6 md:flex-row px-4 sm:px-8 max-w-[1400px] mx-auto">
        <p className="text-sm font-medium">
          {/* Get the current year */}© {new Date().getFullYear()} RentEase.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
