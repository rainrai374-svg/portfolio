import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
      }
    ],
    domains: [
      'localhost',
      'lh3.googleusercontent.com', // Google profile pictures
      'avatars.githubusercontent.com', // GitHub avatars
      'images.unsplash.com', // Unsplash images
      'cdn.pixabay.com', // Pixabay images
      'via.placeholder.com', // Placeholder images
      'res.cloudinary.com', // Cloudinary images
      'firebasestorage.googleapis.com', // Firebase storage
      'i.ibb.co', // ImgBB images
      'miro.medium.com', // Medium images
    ],
    unoptimized: process.env.NODE_ENV === 'development', // Disable optimization in dev for faster builds
  },
  turbopack: {
  },
};

export default nextConfig;
