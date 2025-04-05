import { useQuery } from "@tanstack/react-query"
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