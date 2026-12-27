import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/guides/best-blender-for-fruit-smoothies", destination: "/guides/best-small-blender-for-smoothies", statusCode: 301 },
      { source: "/guides/best-blender-for-smoothies-and-ice", destination: "/guides/best-blender-for-smoothies", statusCode: 301 },
      { source: "/guides/best-air-fryer-toaster-ovens", destination: "/guides/best-toaster-oven-air-fryer", statusCode: 301 },
      { source: "/guides/best-air-fryer-toaster-oven-combo", destination: "/guides/best-toaster-oven-air-fryer", statusCode: 301 },
      { source: "/guides/best-pod-coffee-maker", destination: "/guides/best-single-serve-coffee-maker", statusCode: 301 },
      { source: "/guides/best-glass-air-fryer-non-toxic", destination: "/guides/best-glass-air-fryer", statusCode: 301 },
    ];
  },
  images: {
    // Free image-transformation quota exhausted (100%, 23 Dec 2026): serve
    // images as-is, bypassing the optimizer, until the allowance resets.
    // Then remove unoptimized; the sizes + long cache below keep usage low.
    unoptimized: true,
    // Fewer widths + a long cache keep Vercel image transformations well
    // inside the free quota; product and recipe images are stable files.
    deviceSizes: [640, 828, 1080, 1600],
    imageSizes: [256, 384],
    formats: ["image/webp"],
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 days
    remotePatterns: [
      { protocol: "https", hostname: "m.media-amazon.com", pathname: "/**" },
      { protocol: "https", hostname: "images-na.ssl-images-amazon.com", pathname: "/**" },
      { protocol: "https", hostname: "foodgressing.com", pathname: "/**" },
      { protocol: "https", hostname: "www.bigw.com.au", pathname: "/**" },
      { protocol: "https", hostname: "ak1.ostkcdn.com", pathname: "/**" },
      { protocol: "https", hostname: "mobileimages.lowes.com", pathname: "/**" },
      { protocol: "https", hostname: "www.costco.com.au", pathname: "/**" },
      { protocol: "https", hostname: "slimages.macysassets.com", pathname: "/**" },
      { protocol: "https", hostname: "media.falabella.com", pathname: "/**" },
      { protocol: "https", hostname: "www.connoisseurusveg.com", pathname: "/**" },
      { protocol: "https", hostname: "airfryers.bg", pathname: "/**" },
      { protocol: "https", hostname: "www.buskando.com.br", pathname: "/**" },
    ],
  },
};

export default nextConfig;
