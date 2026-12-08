"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";

const MAX_RETRIES = 2;

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  onError,
  ...rest
}: ImageProps & { fallbackLabel?: string }) {
  const [retryCount, setRetryCount] = useState(0);
  const [exhausted, setExhausted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (exhausted) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EBF7FA] p-6 text-center text-[#2D376E]">
        <span className="font-poppins text-[14px] font-semibold">
          {fallbackLabel || alt || "DRGEM Imaging System"}
        </span>
      </div>
    );
  }

  const activeSrc =
    typeof src === "string" && retryCount > 0
      ? `${src}${src.includes("?") ? "&" : "?"}retry=${retryCount}`
      : src;

  return (
    <Image
      {...rest}
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={(e) => {
        onError?.(e);
        if (retryCount < MAX_RETRIES) {
          const delay = 700 + retryCount * 900 + Math.floor(Math.random() * 400);
          timerRef.current = window.setTimeout(() => {
            setRetryCount((c) => c + 1);
          }, delay);
        } else {
          setExhausted(true);
        }
      }}
    />
  );
}
