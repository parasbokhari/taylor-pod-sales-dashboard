/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.fs1.hubspotusercontent-na1.net",
        pathname: "/hubfs/**",
      },
      {
        protocol: "https",
        hostname: "www.taylor.com",
        pathname: "/hubfs/**",
      },
    ],
  },
};

export default nextConfig;
