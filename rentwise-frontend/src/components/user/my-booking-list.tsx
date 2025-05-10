"use client";

import { getMonthName } from "@/lib/getMonthName";
import { useGetMyBookings } from "@/services/api/bookingApi";
import React, { useEffect, useState } from "react";
import BookingCard from "./BookingCard";
import { CalendarX } from "lucide-react";
import Link from "next/link";
import { useGetAllAgreements } from "@/services/api/agreementApi";

export interface Booking {
  _id: string;
  tenant: string;
  landlord: string;
  property: string;
  status: string;
  visitDate: string;
  prefferedTime: string;
  information: string;
  prefferedContact: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface GroupedBookings {
  month: string;
  bookings: Booking[];
}

const MyBookingList = () => {
  const [groupedBookings, setGroupedBookings] = useState<GroupedBookings[]>([]);
  const { data: bookings, isLoading } = useGetMyBookings();
  const { data: agreementList } = useGetAllAgreements();

  function groupBookingsByMonth(bookings: Booking[]): GroupedBookings[] {
    const groups: Record<string, Booking[]> = {};
    bookings.forEach((booking) => {
      const visitDate = new Date(booking.visitDate);
      const monthKey = `${visitDate.getFullYear()}-${String(visitDate.getMonth() + 1).padStart(2, "0")}`;
      if (!groups[monthKey]) groups[monthKey] = [];
      groups[monthKey].push(booking);
    });
    return Object.entries(groups).map(([month, bookings]) => ({ month, bookings }));
  }

  useEffect(() => {
    if (bookings?.bookings) {
      const grouped = groupBookingsByMonth(bookings.bookings);
      setGroupedBookings(grouped);
    }
  }, [bookings]);

  if (isLoading) {
    return <div className="text-center text-gray-500 py-10">Loading bookings...</div>;
  }

  if (groupedBookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center text-gray-600 bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <CalendarX className="w-12 h-12 mb-4 text-gray-400" />
        <p className="text-lg font-semibold mb-2">No bookings yet</p>
        <p className="text-sm mb-4">You haven&apos;t scheduled any visits.</p>
        <Link
          href="/properties"
          className="px-4 py-2 bg-theme text-white rounded  transition"
        >
          Explore Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="font-poppins space-y-6">
      {groupedBookings.map((group, index) => (
        <div key={index} className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800 border-b pb-1">
            {getMonthName(parseInt(group.month.split("-")[1]))} {group.month.split("-")[0]}
          </h3>
          {group.bookings.map((booking) => (
            <BookingCard key={booking._id} booking={booking} agreements={agreementList?.agreements} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default MyBookingList;
