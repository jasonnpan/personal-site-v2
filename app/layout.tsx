import type { Metadata } from "next";
import { Bevan, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

const bevan = Bevan({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bevan",
});

export const metadata: Metadata = {
  title: "Jason Pan",
  description:
    "Building things on the internet. Incoming software engineer at Whatnot, studying computer science at the University of Waterloo.",
  authors: [{ name: "Jason Pan" }],
  openGraph: {
    title: "Jason Pan",
    description: "Building things on the internet.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${bevan.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
