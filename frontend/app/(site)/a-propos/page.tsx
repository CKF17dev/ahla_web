import type { Metadata } from "next";
import { AProposContent } from "@/components/a-propos/AProposContent";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez Ahla Finance : qui nous sommes, notre mission et nos engagements.",
};

export default function AProposPage() {
  return <AProposContent />;
}
