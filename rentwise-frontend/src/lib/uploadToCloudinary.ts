import axios from "axios";

export async function uploadToCloudinary(file: any){
    const res = await axios.post("https://api.cloudinary.com/v1_1/dg5gbzoms/image/upload", {file: file, upload_preset: "ml_default"},{

        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
    return res.data;
}