import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useForgotPassword } from "@/services/api/authApi";
import toast from "react-hot-toast";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

interface ForgotPasswordFormData {
  email: string;
}

const ForgotPasswordForm = ({ setIsVerified }: { setIsVerified: (isVerified: boolean) => void }) => {
  const router = useRouter();
  const [error, setError] = useState("");

  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = (data: ForgotPasswordFormData) => {
    forgotPassword(data, {
        onSuccess: (resData) => {
        setIsVerified(true);
      },
      onError: (error) => {
        toast.error("Failed to reset password");
      },
    });
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <Input
          id="email"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          className="mt-1 block w-full rounded-sm border border-gray-300 px-3 py-5 shadow-sm  focus:outline-none focus:ring-1 "
          placeholder="name@example.com"
          disabled={isPending}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

   
      {error && <p className="text-sm text-red-600 text-center">{error}</p>}

      <Button type="submit" disabled={isPending} className="w-full py-5">
        {isPending ? "Submitting..." : "Submit"}
      </Button>
    </form>
  );
};

export default ForgotPasswordForm;