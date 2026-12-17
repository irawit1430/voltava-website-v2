"use client";

/**
 * ProductImage: next/image for /media/... product renders that falls back to a neat SVG device silhouette if the file is missing.
 * Props: src, alt, width (default 1200), height (default 900), priority, sizes, blend (multiply onto light cards, default true), className.
 * The wrapper keeps the width/height aspect ratio, so there is no layout shift either way.
 */
import { useState } from "react";
import Image from "next/image";
import styles from "./ProductImage.module.css";

// Matte-black BMS slab with a green core, drawn in a 400 x 300 box
function Silhouette({ alt }) {
  return (
    <svg className={styles.fallback} viewBox="0 0 400 300" role="img" aria-label={alt} preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="pi-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0a3c14" stopOpacity=".22" />
          <stop offset="1" stopColor="#0a3c14" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pi-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2a24" />
          <stop offset="1" stopColor="#0d1612" />
        </linearGradient>
        <linearGradient id="pi-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9cf25a" />
          <stop offset="1" stopColor="#2f9a1a" />
        </linearGradient>
      </defs>
      <ellipse cx="205" cy="246" rx="165" ry="16" fill="url(#pi-shadow)" />
      <polygon points="60,98 96,66 372,66 336,98" fill="#2b3a33" />
      <polygon points="336,98 372,66 372,186 336,218" fill="#0a110e" />
      <rect x="60" y="98" width="276" height="120" rx="6" fill="url(#pi-front)" />
      <g stroke="#3b4d44" strokeWidth="2" strokeLinecap="round" opacity=".8">
        {[120, 142, 164, 186, 208, 230, 252, 274, 296, 318].map((x) => (
          <line key={x} x1={x} y1="98" x2={x + 30} y2="70" />
        ))}
      </g>
      <rect x="132" y="128" width="132" height="60" rx="10" fill="#0a1410" stroke="#1f2f27" />
      <rect x="140" y="136" width="116" height="44" rx="7" fill="url(#pi-core)" />
      <path d="M204 141l-12 22h9l-4 13 15-24h-9z" fill="#0a1410" opacity=".85" />
      <circle cx="86" cy="118" r="4" fill="#7ce82f" />
      <circle cx="102" cy="118" r="4" fill="#2f4a3a" />
      <circle cx="312" cy="128" r="9" fill="#243229" stroke="#3b4d44" />
      <circle cx="312" cy="176" r="9" fill="#243229" stroke="#3b4d44" />
    </svg>
  );
}

export default function ProductImage({ src, alt = undefined, width = 1200, height = 900, priority = false, sizes, blend = true, className = "" }) {
  const [failed, setFailed] = useState(false);
  // An image can fail before React hydrates and miss onError, so also check it as it mounts
  const check = (el) => {
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  };
  return (
    <div className={`${styles.wrap} ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {failed ? (
        <Silhouette alt={alt} />
      ) : (
        <Image
          ref={check}
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={`${styles.img} ${blend ? styles.blend : ""}`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
