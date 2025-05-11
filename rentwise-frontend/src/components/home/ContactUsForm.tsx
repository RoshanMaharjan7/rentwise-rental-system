"use client";

import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import React from "react";
import { useSubmitContact } from "@/services/api/contactApi";
import { toast } from "react-hot-toast";
import { Loader2 } from "lucide-react";
interface ContactUsFormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

const ContactUsForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactUsFormData>();

  const { mutate: submitContact, isPending } = useSubmitContact();

  const onSubmit = (data: ContactUsFormData) => {
    submitContact(data, {
      onSuccess: () => {
        toast.success("Message sent successfully");
        reset();
      },
      onError: () => {
        toast.error("Failed to send message");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-poppins">
      <div className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">First Name</label>
            <input
              type="text"
              {...register("firstName", { required: "First name is required" })}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            {errors.firstName && (
              <p className="text-red-500 text-xs">{errors.firstName.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Last Name</label>
            <input
              type="text"
              {...register("lastName", { required: "Last name is required" })}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            {errors.lastName && (
              <p className="text-red-500 text-xs">{errors.lastName.message}</p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
          {errors.email && (
            <p className="text-red-500 text-xs">{errors.email.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Message</label>
          <textarea
            {...register("message", { required: "Message is required" })}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[120px]"
          ></textarea>
          {errors.message && (
            <p className="text-red-500 text-xs">{errors.message.message}</p>
          )}
        </div>
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Sending..." : "Send Message"}
        </Button>
      </div>
    </form>
  );
};

export default ContactUsForm;
