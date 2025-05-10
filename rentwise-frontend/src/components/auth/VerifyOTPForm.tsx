"use client";

import type React from "react";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Building, CheckCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useVerifyOtp, useResendOtp } from "@/services/api/authApi";
import toast from "react-hot-toast";
import Cookies from "js-cookie";

const VerifyOTPForm = ({
  setIsVerified,
}: {
  setIsVerified: (isVerified: boolean) => void;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const { mutate: verifyOtp, isPending: isVerifying } = useVerifyOtp();
  const { mutate: resendOtp, isPending: isResending } = useResendOtp();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0 && !canResend) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0 && !canResend) {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [countdown, canResend]);

  const handleOtpChange = (index: number, value: string) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    // Take only the last character if multiple are pasted
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    // Handle backspace
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").trim();

    // Check if pasted content is a 6-digit number
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
    }
  };

  const handleResendOTP = async () => {
    // setisVerifying(true);
    // try {
    //   // Simulate API call
    //   await new Promise((resolve) => setTimeout(resolve, 1500));
    //   setCountdown(60);
    //   setCanResend(false);
    //   setError("");
    // } catch (error) {
    //   console.error("Failed to resend OTP", error);
    // } finally {
    //   setisVerifying(false);
    // }

    resendOtp(
      { email },
      {
        onSuccess: (resData) => {
          toast.success("OTP sent successfully");
          setCountdown(60);
          setCanResend(false);
          setError("");
        },
        onError: (error) => {
          toast.error("Failed to resend OTP");
        },
      }
    );
  };

  const handleVerifyOTP = async () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    verifyOtp(
      { email, OTP: otpValue },
      {
        onSuccess: (resData) => {
          toast.success("OTP verified successfully");
          setIsVerified(true);
          setTimeout(() => {
            Cookies.set("token", resData.token, { expires: 7 });
            router.push("/");
          }, 2000);
        },
        onError: (error) => {
          toast.error("Invalid OTP. Please try again.");
        },
      }
    );
  };

  return (
    <div className="flex flex-col font-poppins">
      <div className="flex flex-1 flex-col justify-center py-4">
        <div className="mx-auto w-full max-w-md">
          <div className="flex flex-col items-center space-y-2">
            <div className="space-y-2 w-full flex flex-col items-center lg:items-start">
              <h2 className="text-2xl font-semibold tracking-tight">
                Enter verification code
              </h2>
              <p className="text-sm text-gray-600">
                We&apos;ve sent a 6-digit code to your email
              </p>
            </div>
          </div>
          <div className="mt-8 space-y-6">
            {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error}
              </div>
            )}
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
              <div className="space-y-4">
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      ref={(el) => {
                        if (el) {
                          inputRefs.current[index] = el;
                        }
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={index === 0 ? handlePaste : undefined}
                      className="h-12 w-12 text-center text-lg border-primary/50 focus:border-primary"
                    />
                  ))}
                </div>
                <Button
                  onClick={handleVerifyOTP}
                  className="w-full"
                  disabled={isVerifying || otp.join("").length !== 6}
                >
                  {isVerifying ? "Verifying..." : "Verify Code"}
                </Button>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Didn&apos;t receive the code?
              </p>
              {canResend ? (
                <Button
                  variant="link"
                  onClick={handleResendOTP}
                  disabled={isVerifying}
                  className="mt-2"
                >
                  {isResending ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Resending...
                    </>
                  ) : (
                    "Resend code"
                  )}
                </Button>
              ) : (
                <p className="mt-2 text-sm font-medium">
                  Resend available in {countdown} seconds
                </p>
              )}
            </div>
            <div className="text-center text-sm">
              <Link href="/auth/login" className="text-primary hover:underline">
                Back to login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VerifyOTPFormWithSuspense = ({
  setIsVerified,
}: {
  setIsVerified: (isVerified: boolean) => void;
}) => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyOTPForm setIsVerified={setIsVerified} />
    </Suspense>
  );
};

export default VerifyOTPFormWithSuspense;