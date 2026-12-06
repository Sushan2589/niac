/** @type {import('next').NextConfig} */
const apiProtocol = process.env.NEXT_PUBLIC_API_PROTOCOL || "http";
const apiHost = process.env.NEXT_PUBLIC_API_HOST || "localhost";
const apiPort =
  process.env.NEXT_PUBLIC_API_PORT !== undefined
    ? process.env.NEXT_PUBLIC_API_PORT
    : apiProtocol === "https"
      ? ""
      : "8000";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-6a8b798bea3849c8aa4beb569a2df606.r2.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.niac.org.np",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "niachosting.pythonanywhere.com",
        pathname: "/media/**",
      },
      {
        protocol: "https",
        hostname: "niac.pythonanywhere.com",
        pathname: "/media/**",
      },
      {
        protocol: "https",
        hostname: "niac.org.np",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.niac.org.np",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "niac.asia",
        pathname: "/**",
      },
      {
        protocol: apiProtocol,
        hostname: apiHost,
        ...(apiPort ? { port: apiPort } : {}),
        pathname: "/media/**",
      },
      // Google profile pictures (OAuth avatars)
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/a/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/a-/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 85],
    minimumCacheTTL: 2678400, // 31 days
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

export default nextConfig;
