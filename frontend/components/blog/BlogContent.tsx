"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/layout/Container";
import { getPosts, type Post } from "@/lib/api";
import { img, useSiteImages } from "@/lib/useSiteImages";

const PER_PAGE = 9;

function formatDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function BlogContent() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const images = useSiteImages();
  const wave = img(images, "about.wave");

  useEffect(() => {
    let mounted = true;
    getPosts()
      .then((data) => {
        if (mounted) setPosts(data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(posts.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pagePosts = useMemo(() => {
    const start = (currentPage - 1) * PER_PAGE;
    return posts.slice(start, start + PER_PAGE);
  }, [posts, currentPage]);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <section className="relative overflow-hidden bg-white pb-[5rem]">
      {wave && (
        <div className="pointer-events-none absolute inset-x-0 top-[7.1875rem] h-[16.6875rem]" aria-hidden="true">
          <Image src={wave} alt="" fill className="object-cover object-top" sizes="100vw" />
        </div>
      )}

      <Container size="default" className="relative pt-[5rem]">
        <div className="flex justify-center">
          <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
            Blog
          </span>
        </div>

        <h1 className="mt-[0.2625rem] text-center text-display font-extrabold text-ink">
          Découvrez <span className="text-brand">nos Articles</span>
        </h1>
      </Container>

      <Container size="blog" className="relative mt-[5rem]">
        <div className="mx-auto flex max-w-[107.25rem] flex-wrap justify-center gap-[0.9375rem]">
          {pagePosts.map((post) => {
            const href = post.external_url ?? `/blog/${post.slug}`;
            const category = post.category ?? "Mobile app";
            return (
              <article
                key={post.id}
                className="w-full max-w-[33.125rem] rounded-[1.25rem] bg-surface-alt px-[2.5rem] pb-[2.5rem] pt-[2.5rem]"
              >
                <Link
                  href={href}
                  target={post.external_url ? "_blank" : undefined}
                  rel={post.external_url ? "noopener noreferrer" : undefined}
                  className="block overflow-hidden rounded-[0.9375rem]"
                >
                  <Image src={post.image_url} alt="" width={450} height={293} className="h-[18.341875rem] w-full object-cover" />
                </Link>

                <div className="mt-[1.875rem] flex flex-wrap items-center gap-x-2 text-meta text-muted">
                  <span>{formatDate(post.published_at)}</span>
                  <span>|</span>
                  <span>{category}</span>
                  <span>|</span>
                  <span>{post.comments_count} Comments</span>
                </div>

                <h2 className="mt-[1.25rem] whitespace-pre-line text-article font-bold text-ink">
                  {post.title}
                </h2>

                <div className="mt-[1.875rem] flex items-center justify-between gap-4">
                  <span className="inline-flex h-[1.8625rem] items-center rounded-full border border-accent px-[1.25rem] text-meta font-medium text-accent">
                    {category}
                  </span>
                  <Link
                    href={href}
                    target={post.external_url ? "_blank" : undefined}
                    rel={post.external_url ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-body font-bold text-brand hover:text-brand-deep"
                  >
                    Read more
                    <span aria-hidden="true" className="inline-flex h-[1.875rem] w-[1.875rem] items-center justify-center rounded-full bg-brand text-[0.875rem] text-white">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 && (
          <nav className="mt-[3.75rem] flex items-center justify-center gap-3" aria-label="Pagination">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-2 text-pagination text-ink disabled:opacity-40"
            >
              Prev
            </button>
            {pages.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === currentPage ? "page" : undefined}
                className={[
                  "flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-full text-pagination",
                  n === currentPage ? "bg-brand text-white" : "text-ink hover:bg-surface-alt",
                ].join(" ")}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-2 text-pagination text-ink disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        )}
      </Container>
    </section>
  );
}
