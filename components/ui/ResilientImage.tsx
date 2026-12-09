"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";

const MAX_RETRIES = 3;

export type ResilientFallbackMode = "card" | "logo" | "banner";

interface ResilientImageProps extends ImageProps {
  fallbackLabel?: string;
  fallbackMode?: ResilientFallbackMode;
}

function DrgemWordmarkFallback({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex flex-col leading-none select-none ${className ?? ""}`}
      aria-label="DRGEM Your Best Healthcare"
    >
      <span className="font-poppins text-[19px] md:text-[22px] font-bold tracking-tight">
        <span className="text-white">DR</span>
        <span className="text-[#00A0BC]">GEM</span>
      </span>
      <span className="text-[8px] md:text-[9px] italic tracking-wide text-[#99D9E4]">
        Your Best Healthcare
      </span>
    </span>
  );
}

function ResilientImageInner({
  src,
  alt,
  fallbackLabel,
  fallbackMode = "card",
  onError,
  className,
  ...rest
}: ResilientImageProps) {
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
    if (fallbackMode === "logo") {
      return <DrgemWordmarkFallback className={className} />;
    }
    if (fallbackMode === "banner") {
      return null;
    }
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EBF7FA] p-5 text-center text-[#2D376E]">
        <span className="font-poppins text-[13.5px] font-semibold leading-snug">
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
      className={className}
      onError={(e) => {
        onError?.(e);
        if (retryCount < MAX_RETRIES) {
          const baseDelays = [650, 1500, 2800];
          const delay =
            (baseDelays[retryCount] ?? 2800) + Math.floor(Math.random() * 450);
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
          }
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

export function ResilientImage(props: ResilientImageProps) {
  const srcKey = typeof props.src === "string" ? props.src : "static-img";
  return <ResilientImageInner key={srcKey} {...props} />;
}
