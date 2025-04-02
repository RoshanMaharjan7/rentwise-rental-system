import API from "../axiosInstance"
import { useMutation, useQuery } from "@tanstack/react-query"

interface Contact {
    firstName: string
    lastName: string
    email: string
    message: string
}

export const useSubmitContact = () => {
    return useMutation({
        mutationFn: async (data: Contact) => {
            const response = await API.post(`/contacts`, data)
            return response.data
        }
    })
}

export const useGetContacts = () => {
    return useQuery({
        queryKey: ["contacts"],
        queryFn: async () => {
            const response = await API.get(`/contacts`)
            return response.data
        }
    })
}

export const useGetContactById = (id: string) => {
    return useQuery({
        queryKey: ["contacts", id],
        queryFn: async () => {
            const response = await API.get(`/contacts/${id}`)
            return response.data
        }
    })
}

export const useDeleteContact = (id: string) => {
    return useMutation({
        mutationFn: async () => {
            const response = await API.delete(`/contacts/${id}`)
        }
    })
}