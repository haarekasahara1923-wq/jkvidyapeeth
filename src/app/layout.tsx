import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maa Saraswati Gyan Mandir — Khaniyadhana & Redi Chauraha, Shivpuri (MP)",
  description: "Official website of Maa Saraswati Gyan Mandir — Khaniyadhana & Redi Chauraha, Shivpuri (MP).",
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

