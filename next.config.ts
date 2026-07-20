/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // la optimización de imágenes de Next requiere un servidor
  },
};

export default nextConfig;