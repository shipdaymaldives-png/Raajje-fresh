import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raajje Fresh | Maldives B2B Produce Marketplace",
  description: "Connecting Maldivian farmers with hotels, resorts, restaurants and businesses.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
