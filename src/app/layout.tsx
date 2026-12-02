import type { Metadata } from "next";
import "./globals.css";

import { LanguageProvider } from "@/contexts/LanguageContext";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { DataProvider } from "@/contexts/DataContext";
import { AdminTransitionProvider } from "@/contexts/AdminTransitionContext";

import { FloatingContact } from "@/components/ui/FloatingContact";
import { SmoothScroll } from "@/components/animations/SmoothScroll";

export const metadata: Metadata = {
  title: "UKPBJ Kementerian Ketenagakerjaan Republik Indonesia",
  description: "Portal Pengadaan Barang/Jasa Kementerian Ketenagakerjaan Republik Indonesia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans flex flex-col min-h-screen">
        <AccessibilityProvider>
          <SmoothScroll />
          <LanguageProvider>
            <DataProvider>
              <AdminTransitionProvider>
                {children}
                <FloatingContact />
              </AdminTransitionProvider>
            </DataProvider>
          </LanguageProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
