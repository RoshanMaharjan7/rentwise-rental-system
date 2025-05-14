"use client";

import Link from "next/link";
import Image from "next/image";
import VerifyOTPForm from "@/components/auth/VerifyOTPForm";
import { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function VerifyOtpPage() {
  // State to manage whether the OTP verification is successful
  const [isVerified, setIsVerified] = useState(false);

  return (
    <main className="min-h-screen flex font-poppins">
      {/* Conditional rendering based on OTP verification status */}
      {isVerified ? (
        // Verification successful state
        <div className="flex flex-col items-center justify-center h-screen w-full gap-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
            {/* CheckCircle icon from lucide-react */}
            <CheckCircle className="h-12 w-12 text-theme" strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold text-theme">
            Verification Successful!
          </h1>
          <p className="text-sm text-muted-foreground">
            Redirecting you to Home Page...
          </p>
        </div>
      ) : (
        <>
          {/* Left side - OTP Verification Form */}
          <section className="flex-1 flex items-center justify-center p-8 py-6">
            <div className="w-full max-w-md space-y-7">
              {/* Logo and tagline section */}
              <div className="flex flex-col items-center lg:items-start">
                <Image
                  src="/main/Rentwise.svg"
                  alt="RentWise"
                  width={140}
                  height={140}
                />
                <p className="mt-2 text-sm text-gray-600">
                  Your trusted platform for property rentals
                </p>
              </div>

              <div className="space-y-6">
                {/* OTP Form component */}
                <VerifyOTPForm setIsVerified={setIsVerified} />
              </div>
            </div>
          </section>

          {/* Right side - Image section */}
          <section className="hidden lg:flex justify-center items-center flex-1 relative">
            <div className="absolute inset-0 z-0 bg-gray-50" />
            <Image
              src="/main/BrandLogo.svg"
              alt="RentWise"
              width={260}
              height={260}
              className="z-10"
            />
          </section>
        </>
      )}
    </main>
  );
}
