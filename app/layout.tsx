import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCurrentUser } from "@/lib/auth";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
});

const lato = Lato({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-lato',
});

export const metadata: Metadata = {
  title: "Monique Maakt",
  description: "Handgemaakt vilten speelgoed van Monique",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="nl">
      <body className={`${playfair.variable} ${lato.variable} font-sans bg-stone-50 text-stone-700`}>
        <Navbar isLoggedIn={!!user} isAdmin={user?.role === 'admin'} />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

