import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Regal Tulip Result Portal",
  description:
    "View and manage student results for Regal Tulip School.",
  applicationName: "Regal Tulip Result Portal",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "768x768" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Script id="staff-recovery-redirect" strategy="beforeInteractive">{`
          if (window.location.pathname !== "/reset-password") {
            const hash = new URLSearchParams(window.location.hash.slice(1));
            if (hash.get("type") === "recovery" && hash.has("access_token")) {
              window.location.replace("/reset-password" + window.location.hash);
            }
          }
        `}</Script>
        {children}
      </body>
    </html>
  );
}
