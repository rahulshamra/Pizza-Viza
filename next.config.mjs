/** @type {import('next').NextConfig} */
const nextConfig = {
  optimizeFonts: false, 

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.dominos.co.in",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com", 
      },
    ],
  },
};

export default nextConfig;