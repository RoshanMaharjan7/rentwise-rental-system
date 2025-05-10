import { useMutation, useQuery } from "@tanstack/react-query";
import API from "../axiosInstance";

export const useCreateAgreemetn = () => {
  return useMutation({
    mutationFn: async (agreementData: any) => {
      const response = await API.post("/agreements", agreementData);
      return response.data;
    },
  });
};

export const useGetAgreementById = (agreementID: string) => {
  return useQuery({
    queryKey: ["agreement", agreementID],
    queryFn: async () => {
      const response = await API.get(`/agreements/${agreementID}`);
      return response.data;
    },
  });
};

export const useGetAllAgreements = () => {
  return useQuery({
    queryKey: ["agreements"],
    queryFn: async () => {
      const response = await API.get("/agreements");
      return response.data;
    },
  });
}

export const useUpdateAgreementStatus = () => {
  return useMutation({
    mutationFn: async (agreementData: any) => {
      const response = await API.patch(`/agreements/${agreementData.id}`, {
        status: agreementData.status,
      });
      return response.data;
    },
  });
}
