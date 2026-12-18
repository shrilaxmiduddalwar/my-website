import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Ignito Corporation | AI Automation, Enterprise Software & Digital Solutions",
  description:
    "Ignito Corporation delivers cutting-edge AI business automation, enterprise digital solutions, mobile apps, and cloud-ready systems to automate and scale businesses.",
  keywords: [
    "AI business automation",
    "AI solutions",
    "Ignito Corporation",
    "digital solutions",
    "enterprise website",
    "IT services",
    "LPG distribution app",
    "Ratlam",
    "Madhya Pradesh",
    "software engineering",
    "app development company in Ratlam",
    "website development Ratlam",
    "software company in Madhya Pradesh",
    "mobile app development company India",
    "AI automation agency India",
    "custom software development India",
    "WhatsApp automation for business",
    "algo trading bot development India",
    "custom trading bot developer",
    "Tachyon trading terminal",
    "Bloom Street",
    "I Like PDFs",
    "free PDF tools",
    "merge compress convert PDF free",
  ],
  authors: [{ name: "Ignito Corporation" }],
  metadataBase: new URL("https://ignitocorporation.com"),
  alternates: { canonical: "/" },
  icons: {
    icon: "/ignito-icon.png",
    shortcut: "/ignito-icon.png",
    apple: "/ignito-icon.png",
  },
  openGraph: {
    title: "Ignito Corporation | AI Automation, Enterprise Software & Digital Solutions",
    description:
      "Ignito Corporation delivers cutting-edge AI business automation, enterprise digital solutions, mobile apps, and cloud-ready systems to automate and scale businesses.",
    url: "https://ignitocorporation.com/",
    siteName: "Ignito Corporation",
    images: [
      {
        url: "https://ignitocorporation.com/ignito.png",
        width: 800,
        height: 800,
        alt: "Ignito Corporation Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ignito Corporation | AI Automation, Enterprise Software & Digital Solutions",
    description:
      "Cutting-edge AI business automation, enterprise digital solutions, mobile apps, and cloud-ready systems to automate and scale businesses.",
    images: ["https://ignitocorporation.com/ignito.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": "https://ignitocorporation.com/#organization",
        name: "Ignito Corporation",
        url: "https://ignitocorporation.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://ignitocorporation.com/ignito.png",
          caption: "Ignito Corporation Logo",
        },
        image: "https://ignitocorporation.com/ignito.png",
        telephone: "+91-6232480899",
        email: "support@ignitocorporation.live",
        priceRange: "$$",
        hasMap: "https://maps.app.goo.gl/NfseV8JJjN7QofnH6",
        areaServed: [
          { "@type": "City", name: "Ratlam" },
          { "@type": "State", name: "Madhya Pradesh" },
          { "@type": "Country", name: "India" },
          "Worldwide",
        ],
        knowsAbout: [
          "AI business automation",
          "Mobile app development",
          "Website development",
          "Custom software development",
          "Cloud deployment",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software & Automation Services",
          itemListElement: [
            "AI & Business Automation",
            "Mobile & Web App Development",
            "Corporate Website Development",
            "API & Backend Systems",
            "Cloud & Deployment",
            "Support & Maintenance",
            "Custom Algo Trading Bot Development",
          ].map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service },
          })),
        },
        description:
          "Ignito Corporation delivers cutting-edge AI business automation, enterprise digital solutions, mobile apps, and cloud-ready systems to automate and scale businesses.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Katju Nagar, Mahesh Nagar, Laxman Pura",
          addressLocality: "Ratlam",
          addressRegion: "Madhya Pradesh",
          postalCode: "457001",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+91-6232480899",
          email: "support@ignitocorporation.live",
          availableLanguage: ["English", "Hindi"],
        },
        subOrganization: {
          "@type": "Organization",
          name: "Bloom Street",
          description: "Bloom Street, a subsidiary of Ignito Corporation, builds and owns Tachyon, an in-house trading terminal.",
          logo: "https://ignitocorporation.com/bloomstreet-logo.png",
        },
        sameAs: [
          "https://x.com/Ignito485001",
          "https://www.linkedin.com/company/ignito-corporation/about/",
        ],
      },
      {
        "@type": "WebApplication",
        "@id": "https://www.ilikepdfs.com/#app",
        name: "I Like PDFs",
        url: "https://www.ilikepdfs.com",
        description:
          "Free online PDF tools in Hindi and English: merge, split, compress, convert, rotate, unlock, sign and edit PDFs. No sign-up, no watermark.",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        inLanguage: ["en", "hi"],
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        publisher: {
          "@id": "https://ignitocorporation.com/#organization",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://ignitocorporation.com/#website",
        url: "https://ignitocorporation.com/",
        name: "Ignito Corporation",
        description: "AI Business Automation & Enterprise Digital Solutions",
        publisher: {
          "@id": "https://ignitocorporation.com/#organization",
        },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        {/* Google Analytics Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17300844145"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17300844145');

            window.gtag_report_conversion = function(url) {
              var opened = false;
              var callback = function () {
                if (!opened && typeof(url) !== 'undefined' && url) {
                  opened = true;
                  if (url.startsWith('tel:') || url.startsWith('mailto:')) {
                    window.location.href = url;
                  } else {
                    window.open(url, '_blank', 'noopener,noreferrer');
                  }
                }
              };
              setTimeout(callback, 400);
              try {
                if (typeof gtag === 'function') {
                  gtag('event', 'conversion', {
                    'send_to': 'AW-17300844145/e5HbCMW4heMcEPHc17lA',
                    'event_callback': callback,
                    'event_timeout': 2000
                  });
                } else {
                  callback();
                }
              } catch (err) {
                callback();
              }
              return false;
            };

            // Records the conversion only; the link itself handles navigation
            window.gtag_track_conversion = function() {
              try {
                if (typeof gtag === 'function') {
                  gtag('event', 'conversion', {
                    'send_to': 'AW-17300844145/e5HbCMW4heMcEPHc17lA',
                    'transport_type': 'beacon'
                  });
                }
              } catch (err) {}
            };
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
