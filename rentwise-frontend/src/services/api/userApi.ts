import { useMutation, useQuery } from "@tanstack/react-query"
import API from "../axiosInstance"

export const useGetCurrentUser = () => {
    return useQuery({
        queryKey: ["currentUser"],
        queryFn: async () => {
            const response = await API.get(`/users/current-user`)
            return response.data
        },
    })
}

export const useUpdateUser = () => {
    return useMutation({
        mutationFn: async (userData: any) => {
            const response = await API.put(`/users/${userData?._id}`, userData)
            return response.data
        },
    })
}