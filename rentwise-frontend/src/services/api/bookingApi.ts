import { useMutation, useQuery } from "@tanstack/react-query"
import API from "../axiosInstance"

// Create Booking
export const useCreateBooking = () => {
    return useMutation({
        mutationFn: async (bookingData: any) => {
            const response = await API.post("/bookings", bookingData)
            return response.data
        }
    })
}

// Get My Bookings
export const useGetMyBookings = () => {
    return useQuery({
        queryKey: ["my-bookings"],
        queryFn: async () => {
            const response = await API.get("/bookings/my-bookings")
            return response.data
        }
    })
}

// Update Status of Booking
export const useUpdateBookingStatus = () => {
    return useMutation({
        mutationFn: async (bookingData: any) => {
            const response = await API.patch(`/bookings/status/${bookingData?._id}`, bookingData)
            return response.data
        }
    })
}


// Get My Appointments
export const useGetMyAppointments = () => {
    return useQuery({
        queryKey: ["my-appointments"],
        queryFn: async () => {
            const response = await API.get("/bookings/my-appointments")
            return response.data
        }
    })
}
