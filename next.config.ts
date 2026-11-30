import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/project", destination: "/work", permanent: false },
      { source: "/projects", destination: "/work", permanent: false },
      { source: "/resume", destination: "/resume/Kapil-Jadhav-Resume.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
