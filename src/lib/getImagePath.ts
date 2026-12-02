const PLACEHOLDER = "/placeholder.svg";

const S3_BUCKET = process.env.NEXT_PUBLIC_AWS_S3_BUCKET;
const S3_REGION = process.env.NEXT_PUBLIC_AWS_REGION;

/** Base URL for stored files, or null when the S3 env vars aren't set. */
export const S3_BASE_URL =
  S3_BUCKET && S3_REGION
    ? `https://${S3_BUCKET}.s3.${S3_REGION}.amazonaws.com`
    : null;

/**
 * Resolves an image value to something `next/image` can load:
 * - full URLs are returned unchanged
 * - paths starting with "/" are files in `public/` (bundled defaults)
 * - anything else is an S3 object key; without S3 config (local dev) it
 *   falls back to the placeholder instead of building a broken URL
 */
export const getImagePath = (path?: string | null) => {
  if (!path) return PLACEHOLDER;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/")) return path;
  if (!S3_BASE_URL) return PLACEHOLDER;
  return `${S3_BASE_URL}/${path}`;
};
