import Link from "next/link";
import Image from "next/image";

// Footer Component
export function Footer() {
  return (
    <footer className="w-full border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4 sm:px-8 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-2">
          <Image
            src="/main/BrandLogo.svg"
            alt="RentEase"
            width={56}
            height={56}
          />
          <p className="text-sm font-medium">
            {/* Get the current year */}
            © {new Date().getFullYear()} RentEase. All rights reserved.
          </p>
        </div>
        <div className="flex gap-4">
          <Link href="#" className="text-sm font-medium">
            Terms of Service
          </Link>
          <Link href="#" className="text-sm font-medium">
            Privacy Policy
          </Link>
          <Link href="#" className="text-sm font-medium">
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
