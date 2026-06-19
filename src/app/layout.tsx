import type { Metadata } from "next";
import { Inter, Marcellus } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
});

export const metadata: Metadata = {
  title: "La Maison des Halles | Restaurant à Tours",
  description:
    "Maquette mini-site pour La Maison des Halles : restaurant à Tours, réservation par téléphone, cartes, galerie et informations pratiques.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${marcellus.variable}`}>
        {children}
      </body>
    </html>
  );
}
