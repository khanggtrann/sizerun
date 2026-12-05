/** @type {import('next').NextConfig} */
const nextConfig = {
  // transpilePackages tells Next.js's webpack to compile these workspace packages from their
  // TypeScript source directly. This avoids needing a separate build step for the packages
  // before the demo builds — important for Vercel which only runs `next build` in apps/demo.
  // TODO: when publishing @sizerun/core and @sizerun/react to npm, run tsup first and switch
  // their package.json entry points back to ./dist/*
  transpilePackages: ['@sizerun/core', '@sizerun/react'],
};

export default nextConfig;
