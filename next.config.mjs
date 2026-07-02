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
      {
        protocol: "https",
        hostname: "taylor.com",
        pathname: "/hubfs/**",
      },
      {
        protocol: "https",
        hostname: "pod.taylor.com",
        pathname: "/hubfs/**",
      },
      {
        protocol: "https",
        hostname: "pod-taylor-com.sandbox.hs-sites.com",
        pathname: "/hubfs/**",
      },
    ],
  },
};

export default nextConfig;
