import type { Metadata, Viewport } from "next";
import { Cairo, Amiri } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tafram-monufia-41.vercel.app"),
  title: "فريم تخرج | طب المنوفية - الدفعة ٤١",
  description: "شارك صورتك واحتفظ بذكرى التخرج مع فريم دفعة طب المنوفية ٤١",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "فريم تخرج | طب المنوفية - الدفعة ٤١",
    description: "شارك صورتك واحتفظ بذكرى التخرج مع فريم دفعة طب المنوفية ٤١",
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "فريم تخرج | طب المنوفية - الدفعة ٤١",
    description: "شارك صورتك واحتفظ بذكرى التخرج مع فريم دفعة طب المنوفية ٤١",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#090909",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${amiri.variable}`}>
      <body className="min-h-screen bg-background font-body antialiased">
        {children}
      </body>
    </html>
  );
}
