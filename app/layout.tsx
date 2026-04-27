import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, Geist_Mono } from "next/font/google";
import { ToastProvider } from "@/components/ui/ToastProvider";
import ThemeProvider from "@/components/ThemeProvider";
import LanguageProvider from "@/components/LanguageProvider";
import SiteFooter from "@/components/SiteFooter";
import TelegramInitializer from "@/components/TelegramInitializer";
import "./globals.css";

const headingFont = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://halolwork.uz"),
  title: {
    default: "HalolWork | Trusted Local Work Marketplace",
    template: "%s | HalolWork",
  },
  description:
    "Social marketplace for trusted local masters and QR-verified completed work",
  keywords: [
    "HalolWork",
    "local services",
    "workers marketplace",
    "job requests",
    "QR verification",
    "Uzbekistan",
  ],
  openGraph: {
    title: "HalolWork | Trusted Local Work Marketplace",
    description:
      "Find trusted local workers, post jobs, and verify completed work with secure QR links.",
    images: ["/og-placeholder.svg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${headingFont.variable} ${bodyFont.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <ThemeProvider>
          <TelegramInitializer />
          <LanguageProvider>
            <ToastProvider>
              <div className="flex min-h-full flex-col">
                <div className="flex-1">{children}</div>
                <SiteFooter />
              </div>
            </ToastProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
