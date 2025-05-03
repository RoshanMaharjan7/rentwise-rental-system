import { useMutation, useQuery } from "@tanstack/react-query"
import API from "../axiosInstance"

// function to get current user
export const useGetCurrentUser = () => {
    return useQuery({
        queryKey: ["currentUser"],
        queryFn: async () => {
            const response = await API.get(`/users/current-user`)
            return response.data
        },
    })
}

// function to get user by id
export const useUpdateUser = () => {
    return useMutation({
        mutationFn: async (userData: any) => {
            const response = await API.put(`/users/${userData?._id}`, userData)
            return response.data
        },
    })
}

// function to get properties
export const useGetMyProperties = () => {
    return useQuery({
        queryKey: ["my-properties"],
        queryFn: async () => {
            const response = await API.get(`/properties/my`)
            return response.data
        },
    })
}


export const useGetAllUsers = () => {
    return useQuery({
        queryKey: ["all-users"],
        queryFn:async () => {
            const response = await API.get(`/users`)
            return response.data
        },
    })
}