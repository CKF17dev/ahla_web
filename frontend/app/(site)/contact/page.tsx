import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez l'équipe Ahla Finance.",
};

export default function ContactPage() {
  return <ContactContent />;
}
