import type { Metadata } from "next";
import { FaqContent } from "@/components/faq/FaqContent";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Foire aux questions sur Ahla Finance.",
};

export default function FaqPage() {
  return <FaqContent />;
}
