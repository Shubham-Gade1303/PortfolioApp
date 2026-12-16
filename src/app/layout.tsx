import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { BackToTop } from "@/components/layout/BackToTop";
import { PROFILE_IMAGE_PATH, SITE, SITE_URL } from "@/constants/data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE.name} — ${SITE.role}`,
  description: SITE.tagline,
  alternates: { canonical: "/" },
  keywords: [
    "Java Developer",
    "Full Stack Developer",
    "Spring Boot Developer",
    "React Developer",
    SITE.name,
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.tagline,
    url: SITE_URL,
    siteName: SITE.name,
    type: "website",
    images: [PROFILE_IMAGE_PATH],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.tagline,
    images: [PROFILE_IMAGE_PATH],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ThemeProvider>
          <ScrollProgressBar />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: SITE.name,
                jobTitle: SITE.role,
                email: SITE.email,
                telephone: SITE.phone,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Pune",
                  addressRegion: "Maharashtra",
                  addressCountry: "IN",
                },
                url: SITE_URL,
                sameAs: [
                  "https://github.com/Shubham-Gade1303",
                  "https://linkedin.com/in/shubham-gade-a79905256",
                ],
              }).replace(/</g, "\\u003c"),
            }}
          />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
