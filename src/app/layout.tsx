import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fayyaz Abbas",
  description: "Personal portfolio of Fayyaz Abbas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
