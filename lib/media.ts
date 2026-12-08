const DEFAULT_MEDIA_ORIGIN = "https://www.drgemhealthcare.com";

/**
 * Resolves a mirrored `/wp-content/...` asset path to its full remote URL
 * (percent-encoded so non-ASCII filenames never fail Next.js `preload` ByteString headers).
 */
export function mediaUrl(src: string): string {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return encodeURI(src);
  }
  if (src.startsWith("/wp-content/")) {
    return encodeURI(`${DEFAULT_MEDIA_ORIGIN}${src}`);
  }
  return encodeURI(src);
}
