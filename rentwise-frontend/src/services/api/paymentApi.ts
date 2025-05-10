import { useMutation, useQuery } from "@tanstack/react-query";
import API from "../axiosInstance";

export const useGetTenantPayments = (tenantId: string) => {
  return useQuery({
    queryKey: ["tenantPayments", tenantId],
    queryFn: async () => {
      const response = await API.get(`/payments/tenant/${tenantId}`);
      return response.data;
    },
  });
};

export const useGetLandlordPayments = (landlordId: string) => {
  return useQuery({
    queryKey: ["landlordPayments", landlordId],
    queryFn: async () => {
      const response = await API.get(`/payments/landlord/${landlordId}`);
      return response.data;
    },
  });
};

export const useGetPaymentById = (paymentId: string) => {
  return useQuery({
    queryKey: ["payment", paymentId],
    queryFn: async () => {
      const response = await API.get(`/payments/${paymentId}`);
      return response.data;
    },
  });
};

export const useUpdatePaymentStatus = () => {
  return useMutation({
    mutationFn: async (paymentData: any) => {
      const response = await API.patch(`/payments/${paymentData.id}`, {
        status: paymentData.status,
      });
      return response.data;
    },
  });
};
