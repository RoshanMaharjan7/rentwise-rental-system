import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useSignup } from "@/services/api/authApi";
import toast from "react-hot-toast";
import { Eye, EyeOff, Check, X } from "lucide-react";

interface SignUpFormData {
  username: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const SignUpForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { mutate: signup, isPending } = useSignup();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignUpFormData>();

  const password = watch("password");

  const passwordRequirements = {
    minLength: password?.length >= 8,
    hasUpperCase: /[A-Z]/.test(password || ""),
    hasNumber: /[0-9]/.test(password || ""),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password || ""),
  };

  const isPasswordValid = Object.values(passwordRequirements).every(Boolean);

  const onSubmit = async (data: SignUpFormData) => {
    setError("");
    console.log(data);  
    signup(data, {
      onSuccess: (resData) => {
        toast.success("Signup successful");
        router.push(`/auth/verify-otp?email=${data.email}`);
      },
      onError: (error) => {
        toast.error((error as any)?.response?.data?.message || "Something went wrong. Please try again");
      },
    });
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label
          htmlFor="username"
          className="block text-sm font-medium text-gray-700"
        >
          Full Name
        </label>
        <Input
          id="username"
          type="text"
          {...register("username", {
            required: "Username is required",
            minLength: {
              value: 2,
              message: "Username must be at least 2 characters",
            },
          })}
          className="mt-1 block w-full rounded-sm border border-gray-300 px-3 py-5 shadow-sm "
          placeholder="Your full name"
          disabled={isPending}
        />
        {errors.username && (
          <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
        )}
      </div>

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
          className="mt-1 block w-full rounded-sm border border-gray-300 px-3 py-5 shadow-sm "
          placeholder="name@example.com"
          disabled={isPending}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700"
        >
          Phone Number
        </label>
        <Input
          id="phone"
          type="tel"
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4}$/,
              message: "Invalid phone number format",
            },
          })}
          className="mt-1 block w-full rounded-sm border border-gray-300 px-3 py-5 shadow-sm "
          placeholder="+977 9800000000"
          disabled={isPending}
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700"
        >
          Password
        </label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
              pattern: {
                value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
                message: "Password must contain at least one uppercase letter, one number, and one special character",
              },
            })}
            className="mt-1 block w-full rounded-sm border border-gray-300 px-3 py-5 shadow-sm "
            placeholder="Create a password"
            disabled={isPending}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
        )}
        <div className="mt-2 space-y-1">
          <p className="text-sm font-medium text-gray-700">Password Requirements:</p>
          <div className="space-y-1">
            <div className="flex items-center text-sm">
              {passwordRequirements.minLength ? (
                <Check className="h-4 w-4 text-green-500 mr-2" />
              ) : (
                <X className="h-4 w-4 text-red-500 mr-2" />
              )}
              <span className={passwordRequirements.minLength ? "text-green-600" : "text-gray-600"}>
                At least 8 characters
              </span>
            </div>
            <div className="flex items-center text-sm">
              {passwordRequirements.hasUpperCase ? (
                <Check className="h-4 w-4 text-green-500 mr-2" />
              ) : (
                <X className="h-4 w-4 text-red-500 mr-2" />
              )}
              <span className={passwordRequirements.hasUpperCase ? "text-green-600" : "text-gray-600"}>
                One uppercase letter
              </span>
            </div>
            <div className="flex items-center text-sm">
              {passwordRequirements.hasNumber ? (
                <Check className="h-4 w-4 text-green-500 mr-2" />
              ) : (
                <X className="h-4 w-4 text-red-500 mr-2" />
              )}
              <span className={passwordRequirements.hasNumber ? "text-green-600" : "text-gray-600"}>
                One number
              </span>
            </div>
            <div className="flex items-center text-sm">
              {passwordRequirements.hasSpecialChar ? (
                <Check className="h-4 w-4 text-green-500 mr-2" />
              ) : (
                <X className="h-4 w-4 text-red-500 mr-2" />
              )}
              <span className={passwordRequirements.hasSpecialChar ? "text-green-600" : "text-gray-600"}>
                One special character
              </span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium text-gray-700"
        >
          Confirm Password
        </label>
        <div className="relative">
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value) => value === password || "Passwords do not match",
            })}
            className="mt-1 block w-full rounded-sm border border-gray-300 px-3 py-5 shadow-sm "
            placeholder="Confirm your password"
            disabled={isPending}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-600">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {error && <p className="text-sm text-red-600 text-center">{error}</p>}

      <Button type="submit" disabled={isPending} className="w-full py-5">
        {isPending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
};

export default SignUpForm;