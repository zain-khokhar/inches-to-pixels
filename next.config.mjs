/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    'http://192.168.100.10:3000',
    'http://192.168.100.10:3001',
    'http://192.168.100.10:3002',
    'http://192.168.100.10',
  ],
};

export default nextConfig;
