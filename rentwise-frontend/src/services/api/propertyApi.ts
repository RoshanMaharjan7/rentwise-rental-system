import API from "../axiosInstance";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Filters } from "@/components/property/SearchFilters";
import { PropertyFormData } from "@/components/property/property-form";


export const useGetAllProperties = () => {
  return useQuery({
    queryKey: ["all-properties"],
    queryFn: async () => {
      const response = await API.get(`/properties`);
      return response.data
    }
  })
}

// function to get properties
export const useGetProperties = ({ filters }: { filters: Filters }) => {
  return useQuery({
    queryKey: ["properties", filters],
    queryFn: async () => {
      const response = await API.get(
        `/properties?search=${filters.searchTerm}&minPrice=${filters.minPrice}&maxPrice=${filters.maxPrice}&location=${filters.location}&propertyType=${filters.propertyType}&bedrooms=${filters.bedrooms}&bathrooms=${filters.bathrooms}`
      );
      return response.data;
    },
  });
};

// function to get property by id
export const useGetPropertyById = (id: string) => {
  return useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      const response = await API.get(`/properties/${id}`);
      return response.data;
    },
  });
};

// function to create property
export const useCreateProperty = () => {
  return useMutation({
    mutationFn: async (data: PropertyFormData) => {
      const response = await API.post("/properties", data);
      return response.data;
    },
  });
};

// function to update property
export const useUpdateProperty = () => {
  return useMutation({
    mutationFn: async (data: PropertyFormData) => {
      const response = await API.put(`/properties/${data._id}`, data);
      return response.data;
    },
  });
};

// function to delete property
export const useDeleteProperty = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await API.delete(`/properties/${id}`);
      return response.data;
    },
  });
};