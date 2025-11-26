import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // إعدادات النشر للـ Static Export
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  
  // تحسين الأداء
  compress: true,
  poweredByHeader: false,
  
  // إعدادات SEO
  generateEtags: true,
  
  // إعدادات الأمان
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/(.*)\\.(js|css)$',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600',
          },
        ],
      },
    ];
  },

  // إعدادات إضافية للـ static export
  basePath: '',
  assetPrefix: '',
  
  // تحسين التحميل
  experimental: {
    optimizeCss: true,
  },
  
  // إعدادات الـ Webpack للتحسين
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // تحسين حجم الحزم
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      };
    }
    
    return config;
  },

  // معلومات البناء
  distDir: 'out',
  
  // إعدادات الملف الشخصي
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // إعدادات إضافية
  reactStrictMode: true,
  swcMinify: true,
};

export default nextConfig;
