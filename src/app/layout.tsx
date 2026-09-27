import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JK Vidyapeeth School, Jaderua Gate, Pinto Park, Gwalior",
  description: "Official website of JK Vidyapeeth School — Jaderua Gate, Pinto Park, Gwalior. Contact: +918962678915",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

