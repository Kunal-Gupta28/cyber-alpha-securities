import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Cyber Alpha Security | Learn to see what others miss", template: "%s | Cyber Alpha Security" },
  description: "Build the knowledge, confidence, and practical habits to move through a more connected world with care.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><a className="skip-link" href="#main-content">Skip to content</a>{children}</body>
    </html>
  );
}
