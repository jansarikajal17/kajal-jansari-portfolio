import type { Metadata } from "next";
import "./globals.css";
import ToptalBadge from "@/components/ToptalBadge";

export const metadata: Metadata = {
  title: "Kajal Jansari — Portfolio",
  description: "Frontend Developer with 6+ years of experience building scalable web and mobile applications using React and React Native.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <ToptalBadge />
      </body>
    </html>
  );
}
