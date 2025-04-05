"use client";

import { getMonthName } from "@/lib/getMonthName";
import { useGetMyAppointments, useGetMyBookings } from "@/services/api/bookingApi";
import React, { useEffect, useState } from "react";
import BookingCard from "./BookingCard";
import AppointmentCard from "./my-appointment-card";
export interface Booking {
  _id: string;
  tenant: string;
  landlord: string;
  property: string;
  status: string;
  visitDate: string; // ISO string
  prefferedTime: string;
  information: string;
  prefferedContact: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface GroupedBookings {
  month: string; // e.g., "2025-03"
  bookings: Booking[];
}

const MyAppointmentList = () => {
  const [groupedBookings, setGroupedBookings] = useState<GroupedBookings[]>([]);
  const { data: bookings, isLoading } = useGetMyAppointments();


  function groupBookingsByMonth(bookings: Booking[]): GroupedBookings[] {
    const groups: Record<string, Booking[]> = {};

    bookings.forEach((booking) => {
      const visitDate = new Date(booking.visitDate);
      const monthKey = `${visitDate.getFullYear()}-${String(
        visitDate.getMonth() + 1
      ).padStart(2, "0")}`;

      if (!groups[monthKey]) {
        groups[monthKey] = [];
      }

      groups[monthKey].push(booking);
    });

    return Object.entries(groups).map(([month, bookings]) => ({
      month,
      bookings,
    }));
  }

  useEffect(() => {
    if (bookings?.appointments) {
      const grouped = groupBookingsByMonth(bookings?.appointments);
      setGroupedBookings(grouped);
    }
  }, [bookings]);

  return (
    <div className="font-poppins space-y-4">
      {groupedBookings?.map((group, index) => (
        <div key={index} className="space-y-4">
          <h3 className="font-semibold text-2xl">{getMonthName(parseInt(group.month.split("-")[1]))}</h3>
          {
            group?.bookings?.map((booking) => (
              <AppointmentCard key={booking._id} booking={booking} />
            ))
          }
        </div>
      ))}
    </div>
  );
};

export default MyAppointmentList;
