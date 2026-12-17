"use client";
import { useState } from "react";
import JournalHero from "./JournalHero";

export default function FeaturedCarousel({ posts }) {
  const [index, setIndex] = useState(0);
  const step = (direction) => setIndex(i => (i + direction + posts.length) % posts.length);
  return (
    <section aria-roledescription="carousel" aria-label="Featured articles">
      <JournalHero post={posts[index]} featured>
        {posts.length > 1 && <>
          <button type="button" aria-label="Previous article" onClick={() => step(-1)}>← Prev</button>
          <span>{index + 1} / {posts.length}</span>
          <button type="button" aria-label="Next article" onClick={() => step(1)}>Next →</button>
        </>}
      </JournalHero>
    </section>
  );
}
