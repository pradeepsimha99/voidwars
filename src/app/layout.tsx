import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VoidWars — Multiplayer Arena Combat",
  description:
    "A futuristic multiplayer arena where legends are forged. Battle in real-time, climb the ranks, and dominate the competition with stunning 3D graphics.",
  keywords: ["game", "multiplayer", "arena", "3d", "combat", "voidwars"],
  openGraph: {
    title: "VoidWars — Multiplayer Arena Combat",
    description: "Enter the void. A premium browser-based multiplayer arena experience.",
    type: "website",
    siteName: "VoidWars",
  },
  twitter: {
    card: "summary_large_image",
    title: "VoidWars — Multiplayer Arena Combat",
    description: "Enter the void. A premium browser-based multiplayer arena experience.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-full bg-[#0a0a0f] text-gray-100">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "rgba(18, 18, 26, 0.95)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              color: "#f0f0f0",
              borderRadius: "12px",
              padding: "12px 16px",
            },
            success: {
              iconTheme: { primary: "#00ff88", secondary: "#0a0a0f" },
            },
            error: {
              iconTheme: { primary: "#ff3355", secondary: "#0a0a0f" },
            },
          }}
        />
      </body>
    </html>
  );
}
