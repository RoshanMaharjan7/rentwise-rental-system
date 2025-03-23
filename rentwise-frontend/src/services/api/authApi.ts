import { useMutation } from "@tanstack/react-query"
import API from "../axiosInstance"


export const useLogin = () => {
    return useMutation({
        mutationFn: async (data: any) => {
            const response = await API.post(`/auth/login`, data)
            return response.data
        }
    })
}

export const useSignup = () => {
    return useMutation({
        mutationFn: async (data: any) => {
            const response = await API.post(`/auth/register`, data)
            return response.data
        }
    })
}

export const useVerifyOtp = () => {
    return useMutation({
        mutationFn: async (data: any) => {
            const response = await API.post(`/auth/verifyOTP`, data)
            return response.data
        }
    })
}

export const useResendOtp = () => {
    return useMutation({
        mutationFn: async (data: any) => {
            const response = await API.post(`/auth/resendOTP`, data)
            return response.data
        }
    })
}

export const useForgotPassword = () => {
    return useMutation({
        mutationFn: async (data: any) => {
            const response = await API.post(`/auth/forgotPassword`, data)
            return response.data
        }
    })
}

export const useResetPassword = () => {
    return useMutation({
        mutationFn: async (data: any) => {
            const response = await API.post(`/auth/resetPassword`, data)
            return response.data
        }
    })
}