import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { asset } from "@/lib/paths";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  icons: { icon: asset("/favicon.png") },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body
        style={
          {
            "--hero-image": `url("${asset("/images/hero.jpeg")}")`,
            "--about-image": `url("${asset("/images/about.jpg")}")`,
          } as CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
