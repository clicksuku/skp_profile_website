import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteNavigation from "../components/SiteNavigation";
import { formatPostDate, getBlogPosts } from "./posts";

export const revalidate = 3600;

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main className="blog-page">
      <SiteNavigation />
      <div className="blog-content">
        <div className="blog-heading">
          <div>
            <p className="eyebrow"><span className="section-index">05</span> Writing &amp; ideas</p>
            <h1>Technical Posts<span>.</span></h1>
          </div>
          <a className="text-link" href="https://sundarkp.substack.com/" target="_blank" rel="noreferrer">
            Open on Substack <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="blog-post-list">
          {posts.length > 0 ? posts.map((post, index) => (
            <article className="blog-post-card" key={post.slug}>
              <span className="blog-post-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="blog-post-copy">
                <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.summary}</p>
                <Link className="blog-read-link" href={`/blog/${post.slug}`}>Read article <ArrowUpRight size={14} /></Link>
              </div>
            </article>
          )) : (
            <p className="feed-empty-state">Posts are temporarily unavailable. <a href="https://sundarkp.substack.com/" target="_blank" rel="noreferrer">Visit Substack <ArrowUpRight size={14} /></a></p>
          )}
        </div>
      </div>
    </main>
  );
}
