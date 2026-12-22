import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import { PRIX_NOMBRE } from "@/lib/offre";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.auressia.fr";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Auressia : vos devis relancés automatiquement",
    template: "%s | Auressia",
  },
  description:
    "Auressia relance automatiquement vos devis sans réponse, à votre nom, par email et SMS. Pour les artisans, freelances et petites entreprises. 25 € par mois, SMS inclus, sans engagement.",
  keywords: [
    "relance devis automatique",
    "logiciel relance devis",
    "relance client artisan",
    "relance devis sans réponse",
    "suivi devis freelance",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Auressia",
    images: [{ url: "/og-image-v4.png", width: 1200, height: 630, alt: "Auressia : vos devis relancés automatiquement" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image-v4.png"] },
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Auressia",
      url: BASE_URL,
      email: "louaidehamna@gmail.com",
      logo: `${BASE_URL}/logo-auressia-2026-12.png`,
      founder: { "@type": "Person", name: "Louai Dehamna" },
      address: { "@type": "PostalAddress", addressLocality: "Nice", addressCountry: "FR" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Auressia",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "Relance automatique des devis sans réponse, par email, au nom du professionnel.",
      offers: { "@type": "Offer", price: PRIX_NOMBRE, priceCurrency: "EUR" },
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
