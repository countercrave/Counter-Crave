import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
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
