import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi load the dev server's scripts (dev only; ignored in production).
  allowedDevOrigins: ["192.168.15.3"],
}

export default nextConfig
