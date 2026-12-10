import type { NextConfig } from "next";

// Cache Components는 Cloudflare Workers 런타임에서 요청이 멈추는 문제가 있어 끕니다.
// 메인 페이지는 정적 페이지라 영향 없음.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// 로컬 `next dev`에서 Cloudflare 바인딩을 쓰기 위한 설정
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
