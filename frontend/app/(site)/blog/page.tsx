import type { Metadata } from "next";
import { BlogContent } from "@/components/blog/BlogContent";

export const metadata: Metadata = {
  title: "Blog",
  description: "Découvrez les articles Ahla Finance.",
};

export default function BlogPage() {
  return <BlogContent />;
}
