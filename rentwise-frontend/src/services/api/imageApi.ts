import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export const useImageUpload = () => {
  return useMutation({
    mutationFn: async (data: any) => {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dg5gbzoms/image/upload",
        { file: data.file, upload_preset: "preset_name" },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    },
  });
};
