/** @type {import('next').NextConfig} */

import type { NextConfig } from 'next';

const nextConfig:NextConfig = {
    allowedDevOrigins: ['192.168.0.103'],
   typescript:{
    ignoreBuildErrors: true,
   },

     images : {
    // formats: ['image/avif', 'image/webp'],
    remotePatterns: [
        {
            protocol: 'https',
            hostname: 'res.cloudinary.com',
            port: '',
            pathname: '/dixkqgqsi/image/upload/**',
        },
        {
            protocol: 'https',
            hostname: 'photos.app.goo.gl',
            port: '',
            pathname: '/*',
        },
        {
            protocol: 'https',
            hostname: 'photos.google.com',
            port: '',
            pathname: '/share/**',
        },
    ],
}
}

export default nextConfig;