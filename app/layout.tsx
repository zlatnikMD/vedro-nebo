import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vedro Nebo | Profesionalni Visinski Radovi i Industrijski Alpinizam Beograd",
  description: "Ekspertne usluge rada na visini pristupom sa industrijskog užeta. Bezbedna sanacija dilatacija, hidroizolacija krovova, pranje fasada i seča drveća bez skela u Beogradu i celoj Srbiji.",
  keywords: ["visinski radovi beograd", "industrijski alpinizam", "rad na visini srbija", "fugovanje dilatacija beograd", "pranje fasada sa uzeta", "ciscenje oluka visina", "hidroizolacija krova alpinisti", "secenje drveca alpinizam"],
  authors: [{ name: "Vedro Nebo" }],
  openGraph: {
    title: "Vedro Nebo | Profesionalni Visinski Radovi i Industrijski Alpinizam Beograd",
    description: "Ekspertne usluge rada na visini pristupom sa industrijskog užeta. Bezbedna sanacija dilatacija, hidroizolacija krovova, pranje fasada i seča drveća bez skela.",
    url: "https://visinskiradovibeograd.rs",
    siteName: "Vedro Nebo Visinski Radovi",
    locale: "sr_RS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedro Nebo | Visinski Radovi Beograd",
    description: "Profesionalni pristup industrijskim užetom. Sanacija i održavanje objekata bez potrebe za montažom skela.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Structural JSON-LD Schema for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              'name': 'Vedro Nebo Visinski Radovi',
              'url': 'https://visinskiradovibeograd.rs',
              'logo': 'https://visinskiradovibeograd.rs/logo.png',
              'image': 'https://visinskiradovibeograd.rs/hero-meta.jpg',
              'description': 'Profesionalne usluge izvođenja visinskih radova sa industrijskog užeta bez skele u Beogradu i celoj Srbiji.',
              'telephone': '+381640028111',
              'email': 'info@visinskiradovibeograd.rs',
              'address': {
                '@type': 'PostalAddress',
                'addressLocality': 'Beograd',
                'addressCountry': 'RS'
              },
              'sameAs': [
                'https://www.linkedin.com/company/vedro-nebo'
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

