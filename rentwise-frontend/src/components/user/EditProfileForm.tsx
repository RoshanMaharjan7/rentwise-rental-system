"use clientl";

import React, { use, useEffect, useState } from "react";
import { set, useForm } from "react-hook-form";
import { Input } from "../ui/input";
import { useUpdateUser } from "@/services/api/userApi";
import { useUser } from "@/providers/UserProvider";
import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";

interface UserFormData {
  username: string;
  email: string;
  phone: string;
  profilePicture?: string;
}

const EditProfileForm = ({setOpen}:{
  setOpen: (open: boolean) => void;
}) => {
  const queryClient = useQueryClient();

  const { mutate: updateUser, isPending } = useUpdateUser();
  const { userData } = useUser();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<UserFormData>();

  useEffect(() => {
    if (userData) {
      reset({
        username: userData?.username,
        email: userData?.email,
        phone: userData?.phone,
        profilePicture: userData?.profilePicture,
      });
    }
  }, [userData, reset]);

  const onSubmit = async (data: UserFormData) => {
    const postData = {
      ...userData,
      ...data,
    };

    updateUser(postData, {
      onSuccess: () => {
        toast.success("Profile updated successfully");
        queryClient.invalidateQueries({
          queryKey: ["currentUser"],
        });
        setOpen(false);
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="flex"></div>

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

      <Button>Save Changes</Button>
    </form>
  );
};

export default EditProfileForm;
