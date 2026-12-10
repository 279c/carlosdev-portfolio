
import type { Metadata } from "next";
import type { ReactNode } from "react";
import VisitTracker from "../components/visit-tracker";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://carlosdev.digital"),

  title: {
    default: "CarlosDev | Fleurant Carlos - Full-Stack Web Developer",
    template: "%s | CarlosDev",
  },

  description:
    "Official portfolio of Fleurant Carlos, Full-Stack Web Developer specializing in modern websites, web applications, and mobile development.",

  keywords: [
    "Fleurant Carlos",
    "CarlosDev",
    "Carlos Dev",
    "Full-Stack Developer",
    "Web Developer",
    "Mobile Developer",
    "Software Developer",
    "Next.js Developer",
    "React Developer",
    "Haiti Web Developer",
  ],

  authors: [
    {
      name: "Fleurant Carlos",
      url: "https://carlosdev.digital",
    },
  ],

  creator: "Fleurant Carlos",
  publisher: "CarlosDev",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://carlosdev.digital",
    siteName: "CarlosDev",
    title: "CarlosDev | Fleurant Carlos - Full-Stack Web Developer",
    description:
      "Discover the portfolio of Fleurant Carlos, Full-Stack Web Developer and Software Developer.",
  },

  twitter: {
    card: "summary_large_image",
    title: "CarlosDev | Fleurant Carlos",
    description:
      "Full-Stack Web Developer specializing in modern websites and mobile applications.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
