"use client";

import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { Building } from "lucide-react";
import { useGetCurrentUser } from "@/services/api/userApi";
import Cookies from "js-cookie";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";

// Component for Profile Navigation
const NavProfile = () => {
  const queryClient = useQueryClient();
  const { data: userData, isLoading } = useGetCurrentUser();

  const handleLogout = () => {
    Cookies.remove("token");
    queryClient.invalidateQueries({
        queryKey: ["currentUser"],
    });
  };

  if (userData?.data) {
    return (
      <div className="flex items-center gap-4 ">
        <Link
          href="/properties/list"
          className="text-sm flex items-center gap-2 hover:underline font-medium"
        >
          <Building className="w-4 h-4" />
          List your property
        </Link>
        {/* Auth Changes Left */}
        <DropdownMenu>
          <DropdownMenuTrigger className="focus:outline-none hover:cursor-pointer flex items-center gap-2 font-semibold bg-theme/10 px-2 py-1.5 rounded-md text-sm">
            <Image
              src={
                userData?.data?.profilePicture ||
                `https://avatar.iran.liara.run/username?username=${userData?.data?.username}`
              }
              alt="Profile Picture"
              width={32}
              height={32}
              className="rounded-full"
            />
            {userData?.data?.username}
          </DropdownMenuTrigger>
          <DropdownMenuContent className="font-poppins">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
                <Link href="/profile" className="font-medium hover:cursor-pointer">Profile</Link></DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogout} className="hover:cursor-pointer font-medium">Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 ">
      <Link
        href="/properties/list"
        className="text-sm flex items-center gap-2 hover:underline font-medium"
      >
        <Building className="w-4 h-4" />
        List your property
      </Link>
      {/* Auth Changes Left */}
      <Link href="/auth/login">
        <Button>Login</Button>
      </Link>
    </div>
  );
};

export default NavProfile;
