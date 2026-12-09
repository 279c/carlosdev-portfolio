
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fleurant Carlos | Full-Stack Web Developer",
  description:
    "Portfolio of Fleurant Carlos — Full-Stack Web Developer and Software Developer.",
  keywords: [
    "Fleurant Carlos",
    "CarlosDev",
    "Full-Stack Developer",
    "Web Developer",
    "Mobile Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
