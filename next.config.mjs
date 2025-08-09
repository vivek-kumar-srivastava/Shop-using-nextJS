/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'fakestoreapi.com',
        },
        {
          protocol: 'https',
          hostname: 'cdn.shopify.com',
        },
        {
          protocol: 'https',
          hostname: 'lcci.pk',
        },
        {
          protocol: 'https',
          hostname: 'assets.teenvogue.com',
        },
        {
            protocol:'https',
            hostname:'ichef.bbci.co.uk'
        }
      ],
    },
  };
  
  export default nextConfig;
  