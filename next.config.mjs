const { NEXT_PUBLIC_AWS_S3_BUCKET: s3Bucket, NEXT_PUBLIC_AWS_REGION: s3Region } =
  process.env;

// Allow the configured bucket (if any) in addition to the known one below.
const s3Pattern =
  s3Bucket && s3Region
    ? [{ protocol: "https", hostname: `${s3Bucket}.s3.${s3Region}.amazonaws.com`, pathname: "/**" }]
    : [];

// Storage can be changed in the admin panel (Integrations → File storage),
// so any S3 bucket / CloudFront URL is allowed, plus extra hosts (custom CDN
// domain, R2, Spaces) listed in NEXT_PUBLIC_MEDIA_HOSTS, comma separated.
const storagePatterns = [
  { protocol: "https", hostname: "*.s3.*.amazonaws.com", pathname: "/**" },
  { protocol: "https", hostname: "*.s3.amazonaws.com", pathname: "/**" },
  { protocol: "https", hostname: "*.cloudfront.net", pathname: "/**" },
  ...(process.env.NEXT_PUBLIC_MEDIA_HOSTS || "")
    .split(",")
    .map((h) => h.trim())
    .filter(Boolean)
    .map((hostname) => ({ protocol: "https", hostname, pathname: "/**" })),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    remotePatterns: [
      ...s3Pattern,
      ...storagePatterns,
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },
      {
        protocol: "https",
        hostname: "soul-space-bucket.s3.ap-south-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/**",
      },
      // Local API uploads (backend without S3).
      { protocol: "http", hostname: "localhost", port: "5000", pathname: "/uploads/**" },
      { protocol: "http", hostname: "127.0.0.1", port: "5000", pathname: "/uploads/**" },
      // Demo avatars / blog images.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
