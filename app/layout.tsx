import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fieldline — The High Bregaglia",
  description:
    "Six days, five hut nights and 74 km on foot through Val Bregaglia in the Swiss Alps. Explore the route, meet your guide and plan a summer trek.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/bregaglia.webp" as="image" />
        <link
          rel="preload"
          href="/sky.svg"
          as="image"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
