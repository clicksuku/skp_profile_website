"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type BlogPost } from "../blog/posts";
import type { Photo } from "./photos";

const PHOTOS_ALBUM_URL = "https://photos.app.goo.gl/1uCmFaHnxjMbwU9E6";

export default function CreativesTabs({ posts, photos, initialTab = "posts" }: { posts: BlogPost[]; photos: Photo[]; initialTab?: "posts" | "photos" }) {
  const [tab, setTab] = useState<"posts" | "photos">(initialTab);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const tabs = Array.from(event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='tab']") ?? []);
    const currentIndex = tabs.indexOf(event.currentTarget);
    const nextIndex = event.key === "ArrowRight" || event.key === "End"
      ? (event.key === "End" ? tabs.length - 1 : (currentIndex + 1) % tabs.length)
      : event.key === "ArrowLeft" || event.key === "Home"
        ? (event.key === "Home" ? 0 : (currentIndex - 1 + tabs.length) % tabs.length)
        : -1;

    if (nextIndex >= 0) {
      event.preventDefault();
      tabs[nextIndex]?.focus();
      tabs[nextIndex]?.click();
    }
  };

  return (
    <>
      <div className="creatives-tabs" role="tablist" aria-label="Creatives sections">
        <button id="creatives-general-tab" role="tab" tabIndex={tab === "posts" ? 0 : -1} aria-controls="creatives-general-panel" aria-selected={tab === "posts"} className={tab === "posts" ? "active" : ""} onKeyDown={handleTabKeyDown} onClick={() => setTab("posts")}>
          General
        </button>
        <button id="creatives-photos-tab" role="tab" tabIndex={tab === "photos" ? 0 : -1} aria-controls="creatives-photos-panel" aria-selected={tab === "photos"} className={tab === "photos" ? "active" : ""} onKeyDown={handleTabKeyDown} onClick={() => setTab("photos")}>
          Photos
        </button>
      </div>

      <div id="creatives-general-panel" role="tabpanel" tabIndex={0} aria-labelledby="creatives-general-tab" className="blog-post-list" hidden={tab !== "posts"}>
        {posts.length > 0 ? posts.map((post, index) => (
          <article className="blog-post-card" key={post.slug}>
            <span className="blog-post-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="blog-post-copy">
              <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              <h2><Link href={`/creatives/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.summary}</p>
              <Link className="blog-read-link" href={`/creatives/${post.slug}`}>Read article <ArrowUpRight size={14} /></Link>
            </div>
          </article>
        )) : <p className="feed-empty-state">Posts are temporarily unavailable. <a href="https://sundarkp.substack.com/" target="_blank" rel="noreferrer">Visit Substack <ArrowUpRight size={14} /></a></p>}
      </div>

      <div id="creatives-photos-panel" role="tabpanel" tabIndex={0} aria-labelledby="creatives-photos-tab" hidden={tab !== "photos"}>
        <div className="photo-grid">
          {photos.map((photo) => (
            <a
              className="photo-card"
              key={photo.id}
              href={PHOTOS_ALBUM_URL}
              target="_blank"
              rel="noreferrer"
              title="Open on Google Photos"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
              <span className="photo-card-caption">{photo.alt}</span>
            </a>
          ))}
        </div>
        <a className="text-link photo-album-link" href={PHOTOS_ALBUM_URL} target="_blank" rel="noreferrer">
          View full album on Google Photos <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
