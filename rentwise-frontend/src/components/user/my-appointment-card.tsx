"use client";

import React from "react";
import { Booking } from "./my-booking-list";
import { getWeekdayShortName } from "@/lib/getMonthName";
import {
  CheckCheck,
  CircleCheckBig,
  CircleX,
  Clock4,
  Ellipsis,
  NotebookText,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useUpdateBookingStatus } from "@/services/api/bookingApi";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

const bookingTimes = {
  morning: "9AM - 12PM",
  afternoon: "12PM - 5PM",
  evening: "5PM - 8PM",
};

type BookingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "completed"
  | "cancelled";

const statusStyles: Record<BookingStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
  cancelled: "bg-gray-200 text-gray-700",
};

const AppointmentCard = ({
  booking,
  agreements,
}: {
  booking: Booking;
  agreements: [{ _id: string; bookingId: string }];
}) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate: updateBookingStatus } = useUpdateBookingStatus();
  const agreementData = agreements?.find(
    (agreement) => agreement.bookingId === booking._id
  );

  const handleStatusChange = (status: string) => {
    updateBookingStatus(
      { _id: booking._id, status: status },
      {
        onSuccess: () => {
          toast.success("Booking status updated successfully");
          queryClient.invalidateQueries({
            queryKey: ["my-appointments"],
          });
        },
        onError: () => {
          toast.error("Failed to update booking status");
        },
      }
    );
  };
  return (
    <div className="border-2 border-[#E4E4E7] rounded-md flex gap-4 items-center px-2 md:px-5 py-4">
      <div>
        <span className="text-[#C67834] border-r-2 pr-4 border-[#E4E4E7] text-xl font-medium flex flex-col items-center">
          <p className="text-sm md:text-base">
            {getWeekdayShortName(booking.visitDate)}
          </p>
          <p className="font-bold text-xl md:text-3xl">
            {new Date(booking.visitDate).getDate()}
          </p>
        </span>
      </div>

      <div className="">
        <span className="flex items-center gap-2 text-sm md:text-base font-medium">
          <Clock4 size={20} />
          {bookingTimes[booking?.prefferedTime as keyof typeof bookingTimes]}
        </span>
      </div>

      <p className="text-black/75 font-medium hidden md:block">
        {booking?.information}
      </p>

      <div className="ml-auto flex items-center gap-2 md:gap-4">
        <span
          className={`text-sm font-medium px-2 md:px-3 py-1 rounded-full ${
            statusStyles[booking?.status as BookingStatus]
          }`}
        >
          {booking?.status}
        </span>

        <DropdownMenu>
          <DropdownMenuTrigger className="hover:cursor-pointer border-2 border-[#E4E4E7]  p-1 rounded-md hover:bg-gray-100 transition-all duration-200 ease-in-out">
            <Ellipsis />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="font-poppins font-medium">
            {/* <DropdownMenuItem className="hover:cursor-pointer">
              <Clock4 color="black" />
              Reschedule
            </DropdownMenuItem>
            <DropdownMenuSeparator /> */}
            <DropdownMenuItem
              onClick={() => handleStatusChange("approved")}
              className="hover:cursor-pointer"
            >
              <CheckCheck color="black" />
              Approve
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => handleStatusChange("rejected")}
              className="hover:cursor-pointer"
            >
              <X color="black" />
              Reject
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                if (agreementData) {
                  router.push(`/agreement/view/${agreementData?._id}`);
                } else {
                  router.push(`/agreement/create/${booking._id}`);
                }
              }}
              className="hover:cursor-pointer"
            >
              <NotebookText color="black" />
              Go to Agreement
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => handleStatusChange("cancel")}
              className="hover:cursor-pointer"
            >
              <CircleX color="black" />
              Cancel
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default AppointmentCard;
