import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/chakra-petch/500.css";
import "@fontsource/chakra-petch/600.css";
import "@fontsource/chakra-petch/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "../globals.css";
import { site } from "@/data/site";
import { isLocale, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { Background } from "@/components/Background";
import { Intro } from "@/components/Intro";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dictionaries[lang];
  const title = `${site.name} : ${t.tagline}`;
  return {
    metadataBase: new URL(base),
    title: { default: title, template: `%s | ${site.name}` },
    description: t.description,
    alternates: { canonical: `/${lang}`, languages: { fr: "/fr", en: "/en", "x-default": "/fr" } },
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => dictionaries[l].ogLocale),
      siteName: site.name,
      title,
      description: t.description,
      url: `/${lang}`,
    },
    twitter: { card: "summary_large_image" },
    other: { google: "notranslate" },
  };
}

export const viewport: Viewport = {
  themeColor: "#04060b",
  colorScheme: "dark",
};

/** Pose `intro-pending` avant l'affichage (une fois par session, pas si l'animation est réduite, pas sur un lien ancré). */
const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!location.hash&&!sessionStorage.getItem('emitech-intro'))d.classList.add('intro-pending')}catch(e){}})()`;

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    description: t.description,
    url: `${base}/${lang}`,
    parentOrganization: { "@type": "CollegeOrUniversity", name: t.school },
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "MA" },
  };
  return (
    <html lang={t.htmlLang} translate="no" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#contenu">
          {t.skip}
        </a>
        <Background />
        {children}
        <Intro />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
