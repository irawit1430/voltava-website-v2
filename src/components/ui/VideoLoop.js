"use client";

/**
 * VideoLoop: decorative background-video loop that costs nothing until it is seen.
 * Props: src (mp4), poster (image shown until the video is playing, and forever under prefers-reduced-motion), alt (omit for decorative:
 *        the wrapper is then aria-hidden; pass text to expose it as role="img"), className (size it: aspect-ratio or height; defaults to 16 / 9).
 * Behaviour: reduced motion -> poster only, the mp4 is never requested. Otherwise the src is attached the first time the box is 20% in view,
 *        it plays while visible, pauses when scrolled away or the tab is hidden, and fades in over the poster once frames are playing.
 * Watermark crop: the Flow/Veo sparkle sits at ~89-92% x / 80-86% y of the 16:9 frame. The media layer is sized so that only the top-left
 *        87.5% x 77.5% "safe window" of the frame can be seen, whatever the wrapper's aspect ratio (see VideoLoop.module.css). Assumes 16:9 sources.
 */
import { useEffect, useRef, useState } from "react";
import styles from "./VideoLoop.module.css";

export default function VideoLoop({ src, poster, className = "", alt = "" }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false); // true once frames are actually playing

  useEffect(() => {
    const box = boxRef.current;
    const video = videoRef.current;
    if (!box || !video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const sync = () => {
      if (still.matches) {
        video.pause();
        setReady(false);
        return;
      }
      if (inView && !document.hidden) {
        if (!video.getAttribute("src")) video.src = src; // first play triggers the download
        video.muted = true; // React only sets the property late; autoplay policy needs it before play()
        video.play().catch(() => {}); // blocked or failed: the poster simply stays
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    io.observe(box);
    document.addEventListener("visibilitychange", sync);
    still.addEventListener("change", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      still.removeEventListener("change", sync);
      video.pause();
    };
  }, [src]);

  return (
    <div
      ref={boxRef}
      className={`${styles.wrap} ${className}`}
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": "true" })}
    >
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element -- static export + unoptimized images: a plain lazy <img> is the same thing
        <img className={styles.media} src={poster} alt="" loading="lazy" decoding="async" draggable={false} />
      )}
      <video
        ref={videoRef}
        className={`${styles.media} ${styles.video} ${ready ? styles.ready : ""}`}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        disablePictureInPicture
        disableRemotePlayback
        onPlaying={() => setReady(true)}
      />
    </div>
  );
}
