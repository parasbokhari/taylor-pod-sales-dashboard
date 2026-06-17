/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "39614771.fs1.hubspotusercontent-na1.net",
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
