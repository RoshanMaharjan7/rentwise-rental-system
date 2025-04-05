"use client";

import { useUser } from "@/providers/UserProvider";
import React from "react";
import Image from "next/image";
import { BadgeCheck, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProfilePage = () => {
  const { userData } = useUser();
  return (
    <section className="font-poppins flex-grow">
      <h1 className="font-semibold text-2xl">My Profile</h1>

      <div className="border-2 border-[#E4E4E7] rounded-lg p-4 px-6 mt-4 flex items-center gap-6">
        <Image
          src={
            userData?.profilePicture ||
            `https://avatar.iran.liara.run/username?username=${userData?.username}`
          }
          alt="Profile Picture"
          width={72}
          height={72}
          className="rounded-full"
        />
        <div>
          <span className="font-semibold text-xl">{userData?.username}</span>
          <span className="flex gap-2 items-center font-semibold text-sm">
            <BadgeCheck fill="#52C578" stroke="white" size={28} />
            Verified
          </span>
        </div>

        <Button
          className="ml-auto border-2 rounded-full text-black/50 font-semibold gap-4 border-[#E4E4E7]"
          variant="outline"
        >
          Edit
          <Pencil />
        </Button>
      </div>

      <div className="border-2 border-[#E4E4E7] rounded-lg p-4 px-6 mt-4 flex flex-col  gap-4">
        <h3 className="font-semibold text-lg">Personal Information</h3>
        <span className="w-20 h-0.5 bg-theme"></span>
        <div className="grid grid-cols-2 gap-y-6">
          <p className="flex flex-col font-semibold ">
            <span className="font-medium text-gray-400">First Name:</span>{" "}
            {userData?.username?.split(" ")[0]}
          </p>
          <p className="flex flex-col font-semibold ">
            <span className="font-medium text-gray-400">Last Name:</span>{" "}
            {userData?.username?.split(" ")[1]}
          </p>
          <p className="flex flex-col font-semibold ">
            <span className="font-medium text-gray-400">Email Address:</span>{" "}
            {userData?.email}
          </p>
          <p className="flex flex-col font-semibold ">
            <span className="font-medium text-gray-400">Phone Number:</span>{" "}
            {userData?.phone}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
