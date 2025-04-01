import { useMutation } from "@tanstack/react-query"
import API from "../axiosInstance"


export const useCreateBooking = () => {
    return useMutation({
        mutationFn: async (bookingData: any) => {
            const response = await API.post("/bookings", bookingData)
            return response.data
        }
    })
}
