import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  sassOptions: {
    silenceDeprecations: ['import','legacy-js-api'],  // 静音 @import 警告
  },
  basePath: "/nexaideas/website",
  // 开发或 CI 服务端构建时不静态导出；仅本地生产静态构建时导出
  ...(process.env.NEXT_PUBLIC_IS_DEV === 'true' || process.env.BUILD_FOR_SERVER === 'true'
    ? {}
    : { output: "export" }),
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**"
      }
    ],
    unoptimized: true,
    
  },
  webpack: (config, { dev }) => {
    config.module.rules.push({
      loader: "@svgr/webpack",
      options: {
        prettier: false,
        svgo: false,
        svgoConfig: {
          plugins: [
            {
              name: "preset-default",
              params: {
                overrides: { removeViewBox: false }
              }
            }
          ]
        },
        titleProp: true
      },
      test: /\.svg$/
    });

    // https://docs.walletconnect.com/web3modal/nextjs/about?platform=wagmi#extra-configuration
    config.externals.push("pino-pretty", "lokijs", "encoding");

    // suppressing error for now
    // https://github.com/wevm/wagmi/issues/3232
    config.module.unknownContextCritical = false;

    return config;
  },
};

export default nextConfig;
