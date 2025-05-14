"use client";

import LoginForm from "@/components/auth/LoginForm";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const LoginPage = () => {
  // Local state for loading and error handling (optional future use)
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    // Main container with flex layout and custom font
    <main className={cn("min-h-screen flex font-poppins")}>
      {/* Left side - Login form */}
      <section className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div>
            <Image
              src="/main/Rentwise.svg"
              alt="RentWise"
              width={140}
              height={140}
            />
          </div>

          {/* Welcome text and form */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                Welcome back
              </h2>
              <p className="text-sm text-gray-600">
                Enter your credentials to access your account
              </p>
            </div>

            {/* Login form component */}
            <LoginForm />

            {/* Sign up redirect */}
            <p className="text-center text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/auth/signup"
                className="text-theme hover:text-theme/80 underline underline-offset-4"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Right side - Illustration image (visible on large screens) */}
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
    </main>
  );
};

export default LoginPage;
