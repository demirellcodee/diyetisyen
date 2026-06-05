import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import PageLoader from "@/components/ui/PageLoader";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dyt. Aylin Yılmaz | Uzman Diyetisyen & Beslenme Danışmanı",
  description:
    "Bilimsel temelli, kişiye özel beslenme programları ile sağlıklı yaşam yolculuğunuzda profesyonel destek. Online randevu alın.",
  keywords: [
    "diyetisyen",
    "beslenme danışmanı",
    "kilo verme",
    "sağlıklı beslenme",
    "online diyet",
    "sporcu beslenmesi",
  ],
  openGraph: {
    title: "Dyt. Aylin Yılmaz | Uzman Diyetisyen",
    description: "Sağlıklı yaşam yolculuğunuzda yanınızdayım.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${dmSans.variable} min-h-screen antialiased`}
      >
        <ThemeProvider>
          <PageLoader />
          <ScrollProgress />
          {children}
          <BackToTop />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
