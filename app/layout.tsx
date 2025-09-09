import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Abhijit Ramesh - Senior Consultant & Business Analyst | SASA Engineering",
    template: "%s | Abhijit Ramesh - SASA Engineering"
  },
  description: "Strategic consultant and business analyst at SASA Engineering specializing in smart infrastructure, data analytics, and engineering consulting. Transforming complex challenges into innovative solutions.",
  keywords: [
    "Abhijit Ramesh",
    "Business Analyst",
    "Strategic Consultant",
    "SASA Engineering",
    "Smart Infrastructure",
    "Data Analytics",
    "Engineering Consulting",
    "Business Intelligence",
    "Project Management",
    "Structural Analytics",
    "Smart City Solutions",
    "Engineering Portfolio"
  ],
  authors: [{ name: "Abhijit Ramesh" }],
  creator: "Abhijit Ramesh",
  publisher: "SASA Engineering",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://sasa.engineer"),
  alternates: {
    canonical: "https://sasa.engineer",
  },
  openGraph: {
    title: "Abhijit Ramesh - Senior Consultant & Business Analyst | SASA Engineering",
    description: "Strategic consultant at SASA Engineering specializing in smart infrastructure solutions, data analytics, and engineering consulting. Building tomorrow's smart cities.",
    url: "https://sasa.engineer",
    siteName: "Abhijit Ramesh Portfolio",
    images: [
      {
        url: "https://sasa.engineer/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Abhijit Ramesh - Senior Consultant at SASA Engineering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhijit Ramesh - Senior Consultant & Business Analyst | SASA Engineering",
    description: "Strategic consultant at SASA Engineering specializing in smart infrastructure solutions, data analytics, and engineering consulting.",
    images: ["https://sasa.engineer/og-image.jpg"],
    creator: "@abhijit_ramesh",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Abhijit Ramesh",
    "jobTitle": "Senior Consultant & Business Analyst",
    "worksFor": {
      "@type": "Organization",
      "name": "SASA Engineering",
      "url": "https://sasa.engineer",
      "description": "Smart Architecture & Structural Analytics"
    },
    "url": "https://sasa.engineer",
    "sameAs": [
      "https://linkedin.com/in/abhijit-ramesh",
      "https://github.com/abhijit-ramesh",
      "https://medium.com/@abhijit-ramesh"
    ],
    "knowsAbout": [
      "Business Analysis",
      "Strategic Planning",
      "Data Analytics",
      "Smart Infrastructure",
      "Engineering Consulting",
      "Project Management",
      "Business Intelligence"
    ],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Netaji Subhas Institute of Technology"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "New Delhi",
      "addressCountry": "India"
    },
    "description": "Strategic consultant and business analyst at SASA Engineering specializing in smart infrastructure, data analytics, and engineering consulting."
  }

  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#ef4444" />
        <link rel="canonical" href="https://sasa.engineer" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
