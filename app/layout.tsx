import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: "DA Events — Built for the moment",
    description: "Experience-led event strategy, stage design, production and live technology for corporate and brand moments.",
    openGraph: {
      title: "DA Events — Built for the moment",
      description: "We build live experiences people carry with them.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1536, height: 1024, alt: "DA Events — We build the moment" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "DA Events — Built for the moment",
      description: "We build live experiences people carry with them.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
