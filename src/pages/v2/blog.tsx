/**
 * Blog pages for the v2 storefront: an index at /blog and a reading view at
 * /blog/<slug>. Both reuse the site chrome and the `.ni2-*` design system, so
 * they sit outside the legacy storefront wrapper in CartoonPreview.
 */

import { useEffect } from 'react';
import { Footer, Header } from './chrome';
import { Icon } from './icons';
import { Reveal, useScrollProgress } from './ui';
import {
  BLOG_POSTS,
  findPost,
  type BlogBlock,
  type BlogPost,
} from './blog-data';
import { NI2_CSS } from './styles';

/** Scoped fonts + paper background for the standalone blog routes. */
function useBlogChrome() {
  useEffect(() => {
    const id = 'ni2-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Caveat:wght@500..700&family=Manrope:wght@400..800&display=swap';
      document.head.appendChild(link);
    }
    const previous = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#F1F3FF';
    return () => {
      document.getElementById(id)?.remove();
      document.body.style.backgroundColor = previous;
    };
  }, []);
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <a className="ni2-post" href={`/blog/${post.slug}`}>
      <div
        className={`ni2-post__cover ni2-post__cover--${post.art} ni2-accent--${post.accent}`}
      >
        <span className="ni2-post__num">0{index + 1}</span>
        <Icon name="sparkle" size={30} className="ni2-post__icon" />
        <span className="ni2-post__badge">{post.date}</span>
      </div>
      <div className="ni2-post__body">
        <span className="ni2-post__meta">
          {post.category}
          <span aria-hidden="true">·</span>
          {post.read}
        </span>
        <h3>{post.title}</h3>
        <p>{post.blurb}</p>
        <span className="ni2-post__cta">
          Read the post
          <Icon name="arrowRight" size={16} />
        </span>
      </div>
    </a>
  );
}

function BlogIndex() {
  return (
    <>
      <section className="ni2-blogpage__head">
        <div className="ni2-shell">
          <Reveal>
            <span className="ni2-kicker">From the notebook</span>
            <h1 className="ni2-blogpage__title">
              The serious case for <em>silly.</em>
            </h1>
            <p className="ni2-blogpage__dek">
              Short reads on humor, marketing, and why absurdity sticks. A new
              panel lands every Friday.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="ni2-section ni2-blogpage__list">
        <div className="ni2-shell">
          <div className="ni2-blog__grid">
            {BLOG_POSTS.map((post, i) => (
              <Reveal key={post.slug} delay={i * 70}>
                <PostCard post={post} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function renderBlock(block: BlogBlock, index: number) {
  if (block.type === 'h2') return <h2 key={index}>{block.text}</h2>;
  if (block.type === 'ul') {
    return (
      <ul key={index}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === 'quote') {
    return (
      <blockquote key={index} className="ni2-postpage__quote">
        <Icon name="quote" size={24} className="ni2-postpage__quotemark" />
        <p>{block.text}</p>
      </blockquote>
    );
  }
  return <p key={index}>{block.text}</p>;
}

function PostArticle({ post }: { post: BlogPost }) {
  const index = BLOG_POSTS.findIndex((item) => item.slug === post.slug);
  const others = BLOG_POSTS.filter((item) => item.slug !== post.slug);

  return (
    <article className="ni2-postpage">
      <header className="ni2-postpage__head">
        <div className="ni2-shell">
          <a className="ni2-postpage__back" href="/blog">
            <Icon name="chevronLeft" size={15} strokeWidth={2.2} />
            All posts
          </a>

          <div className="ni2-postpage__topline">
            <span className="ni2-kicker">{post.category}</span>
            <span className="ni2-postpage__meta">
              <Icon name="calendar" size={14} />
              <time dateTime={post.dateTime}>{post.date}</time>
              <span aria-hidden="true">·</span>
              <Icon name="clock" size={14} />
              {post.read}
            </span>
          </div>

          <h1>{post.title}</h1>
          <p className="ni2-postpage__dek">{post.blurb}</p>
        </div>
      </header>

      <div className="ni2-shell ni2-postpage__layout">
        <div className="ni2-postpage__main">
          <div
            className={`ni2-postpage__cover ni2-post__cover--${post.art} ni2-accent--${post.accent}`}
            aria-hidden="true"
          >
            <span className="ni2-post__num">0{index + 1}</span>
            <Icon name="sparkle" size={38} className="ni2-post__icon" />
            <span className="ni2-post__badge">Bob Johnson</span>
          </div>

          <div className="ni2-postpage__body">
            {post.body.map((block, i) => renderBlock(block, i))}
          </div>

          <div className="ni2-postpage__foot">
            <div>
              <strong>Written by Bob Johnson</strong>
              <p>
                Hand-drawn cartoons for brands that refuse to blend in. New panel
                every Friday.
              </p>
            </div>
            <a className="ni2-btn ni2-btn--lime" href="/#newsletter">
              Get posts by email
              <Icon name="arrowRight" size={17} />
            </a>
          </div>
        </div>

        <aside className="ni2-postpage__aside" aria-label="More posts">
          <h2>Keep reading</h2>
          {others.map((other) => (
            <a
              key={other.slug}
              className="ni2-postpage__next"
              href={`/blog/${other.slug}`}
            >
              <span
                className={`ni2-postpage__nextart ni2-accent--${other.accent}`}
              >
                <Icon name="sparkle" size={18} />
              </span>
              <span className="ni2-postpage__nextmeta">
                {other.category} · {other.read}
              </span>
              <strong>{other.title}</strong>
              <Icon name="arrowUpRight" size={16} />
            </a>
          ))}
          <a className="ni2-link-arrow ni2-postpage__allposts" href="/blog">
            All posts
            <Icon name="arrowRight" size={16} />
          </a>
        </aside>
      </div>
    </article>
  );
}

function PostNotFound({ slug }: { slug: string }) {
  return (
    <section className="ni2-section ni2-postpage__missing">
      <div className="ni2-shell">
        <span className="ni2-kicker">Filed elsewhere</span>
        <h1>That post isn’t here.</h1>
        <p>
          We couldn’t find “{slug}”. It may have moved, or the link may be typed
          wrong.
        </p>
        <a className="ni2-btn ni2-btn--ink" href="/blog">
          Back to all posts
          <Icon name="arrowRight" size={17} />
        </a>
      </div>
    </section>
  );
}

export function BlogPage({ route }: { route: string }) {
  useBlogChrome();
  const progress = useScrollProgress();
  const slug = route.startsWith('blog/') ? route.slice(5) : '';
  const post = slug ? findPost(slug) : undefined;

  return (
    <div className="ni2-root ni2-blogpage">
      <style>{NI2_CSS}</style>

      {post && (
        <div
          className="ni2-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      )}

      <Header />

      <main>
        {post ? (
          <PostArticle post={post} />
        ) : slug ? (
          <PostNotFound slug={slug} />
        ) : (
          <BlogIndex />
        )}
      </main>

      <Footer />
    </div>
  );
}
