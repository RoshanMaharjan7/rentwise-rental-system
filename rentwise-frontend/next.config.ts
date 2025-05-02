import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      'icons.veryicon.com', // Your local domains
      "avatar.iran.liara.run",
      "res.cloudinary.com",
      "lh3.googleusercontent.com", // GitHub domains
    ],
  },
};

module.exports = nextConfig;
export default nextConfig;
