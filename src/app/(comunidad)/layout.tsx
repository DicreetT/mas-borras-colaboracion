import type { Metadata } from "next";
import { CommunityShell } from "@/components/community/shell";
import "./community.css";
export const metadata: Metadata = {
  title: {
    absolute: "Amigos del Mas · Un lugar para compartir",
    template: "%s · Amigos del Mas",
  },
  applicationName: "Amigos del Mas",
  description:
    "Un espacio para conocer, compartir y colaborar en la vida del Mas de Borràs. Demostración local con datos ficticios.",
  robots: { index: false, follow: false },
};
export default function CommunityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CommunityShell>{children}</CommunityShell>;
}
