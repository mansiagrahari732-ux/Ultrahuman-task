import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Performance Lab",
  description: "Experience the future of human performance.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
