import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOKULNATH | Network Security Career Portfolio",
  description:
    "A career portfolio focused on cloud infrastructure, DevOps and network security.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
