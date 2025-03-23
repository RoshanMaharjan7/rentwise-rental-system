"use client";

import Link from "next/link";
import Image from "next/image";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen flex font-poppins">
      {/* Left side - Image */}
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

      {/* Right side - Form */}
      <section className="flex-1 flex items-center justify-center p-8 py-6">
        <div className="w-full max-w-md space-y-7">
          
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

          <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                Reset Password
              </h2>
              <p className="text-sm text-gray-600">
                Enter your new password
              </p>
            </div>

          <div className="space-y-6">
            <ResetPasswordForm />
          </div>
        </div>
      </section>
    </main>
  );
}