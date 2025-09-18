import ('next').nextConfig
const nextConfig = {
  /* config options here */
  images:{
 remotePatterns: [
      {
        protocol: 'https',
        hostname: 'worldflags.net',
        // pathname: '**/' 
      },
    ],  },
    experimental: {
    useCache: true,
  },
};

export default nextConfig;
