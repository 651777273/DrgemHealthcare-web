"use client";

const REMOTE_MEDIA_ORIGIN = "https://www.drgemhealthcare.com";

export default function drgemImageLoader({
  src,
}: {
  src: string;
  width?: number;
  quality?: number;
}) {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return encodeURI(src);
  }
  if (src.startsWith("/wp-content/")) {
    return encodeURI(`${REMOTE_MEDIA_ORIGIN}${src}`);
  }
  return encodeURI(src);
}
