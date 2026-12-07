import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samson Holdings (Pvt) Ltd. | Manufacturing & Importing — Sri Lanka",
  description:
    "Samson Holdings (Pvt) Ltd. in Mawanella, Kegalle District. Sri Lankan manufacturer & importer of Paint, Glezol Detergents, Printing Chemicals, Screen Printing, and Digital Solutions since the mid-1990s.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&family=Montserrat:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#0B1F4B] selection:bg-[#C89B3C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
