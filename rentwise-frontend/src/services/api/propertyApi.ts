import API from "../axiosInstance";
import { useQuery } from "@tanstack/react-query";
import { Filters } from "@/components/property/SearchFilters";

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
