"use client";

import { ArrowUpRight } from "lucide-react";
import type { InstagramPost } from "@/data/instagram-posts";

interface InstagramPostGridProps {
  title: string;
  posts: InstagramPost[];
}

export default function InstagramPostGrid({ title, posts }: InstagramPostGridProps) {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-12 border-t border-border bg-bg">
      <div className="max-w-6xl mx-auto space-y-6">
        <h2 className="font-mono text-xs text-amber-400 uppercase tracking-widest">
          // {title}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-surface border border-border/80 hover:border-amber-400/70 rounded-md overflow-hidden flex flex-col transition-colors"
            >
              <div
                className={`relative w-full overflow-hidden bg-zinc-900 ${
                  post.aspect === "4:5" ? "aspect-[4/5]" : "aspect-square"
                }`}
              >
                <img
                  src={post.src}
                  alt={post.caption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-3 flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] text-zinc-300 truncate">
                  {post.caption}
                </p>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
