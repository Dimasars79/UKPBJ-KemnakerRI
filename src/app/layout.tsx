import type { Metadata } from "next";
import { IBM_Plex_Sans, Manrope } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  weight: ["400", "500", "600", "700"],
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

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
      <body className={`${ibmPlexSans.variable} ${manrope.variable} font-sans flex flex-col min-h-screen`}>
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
