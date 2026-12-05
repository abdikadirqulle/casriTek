/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next 16 writes AGENTS.md/CLAUDE.md into the repo root unless disabled.
  agentRules: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Same Hostinger fix as HARRDO: PostCSS/Tailwind runs in worker threads
    // instead of child processes (shared hosts block the local sockets).
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  async redirects() {
    return [
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/pricing", destination: "/services", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
