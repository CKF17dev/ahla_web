"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { getPosts, type Post } from "@/lib/api";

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

export function BlogSection() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    let mounted = true;
    getPosts(3)
      .then((data) => {
        if (mounted) setPosts(data);
      })
      .catch(() => {
        // API indisponible : on garde une section vide plutôt que casser la page.
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="bg-white pb-[6.25rem] pt-[5.8125rem]">
      <Container size="blog">
        <div className="mx-auto max-w-[110.375rem]">
          <div className="flex justify-center">
            <span className="inline-flex h-[1.9375rem] items-center rounded-full bg-accent px-[1rem] text-body text-white">
              Dernières mises à jour
            </span>
          </div>

          <h2 className="mt-[0.4375rem] text-center text-display font-extrabold text-ink">
            Nos derniers articles
          </h2>

          <div className="mx-auto mt-[3.324375rem] flex max-w-[107.25rem] flex-wrap justify-center gap-[0.9375rem]">
            {posts.map((post) => {
              const href = post.external_url ?? `/blog/${post.slug}`;
              const category = post.category ?? "Mobile app";
              return (
                <article
                  key={post.id}
                  className="w-full max-w-[33.125rem] rounded-[1.25rem] bg-surface-soft px-[2.5rem] pb-[2.5rem] pt-[2.5rem]"
                >
                  <Link
                    href={href}
                    target={post.external_url ? "_blank" : undefined}
                    rel={post.external_url ? "noopener noreferrer" : undefined}
                    className="block overflow-hidden rounded-[0.9375rem]"
                  >
                    <Image
                      src={post.image_url}
                      alt=""
                      width={450}
                      height={293}
                      className="h-[18.341875rem] w-full object-cover"
                    />
                  </Link>

                  <div className="mt-[1.875rem] flex flex-wrap items-center gap-x-2 text-meta text-muted">
                    <span>{formatDate(post.published_at)}</span>
                    <span>|</span>
                    <span>{category}</span>
                    <span>|</span>
                    <span>{post.comments_count} Comments</span>
                  </div>

                  <h3 className="mt-[1.25rem] whitespace-pre-line text-article font-bold text-ink">
                    {post.title}
                  </h3>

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
                      <span
                        aria-hidden="true"
                        className="inline-flex h-[1.875rem] w-[1.875rem] items-center justify-center rounded-full bg-brand text-[0.875rem] text-white"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-[2.5rem] flex justify-center">
            <Link
              href="/blog"
              className="inline-flex h-[2.75rem] w-[15.755rem] items-center justify-center rounded-full bg-brand text-button font-bold text-white transition-colors hover:bg-brand-deep"
            >
              Voir Plus d&apos;Articles
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
