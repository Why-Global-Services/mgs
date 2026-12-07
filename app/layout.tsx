
import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Maharishi Global School",
  description:
    "Maharishi Global School IB and Cambridge admissions website.",
  icons: {
    icon: "/assets/optimized/maharishi-logo-transparent.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://rsms.me" />
        <link
          rel="stylesheet"
          href="https://rsms.me/inter/inter.css"
        />
      </head>

      <body>
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
