import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata = {
  title: "ScreenCraft — App Store Screenshot Generator",
  description:
    "Create professional App Store and Google Play screenshots with a layer-based canvas editor. No templates, no Figma — just drag, drop, and export.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
