import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { TerminalSection } from "@/components/TerminalSection";
import { About } from "@/components/About";
import { Bureau } from "@/components/Bureau";
import { Domains } from "@/components/Domains";
import { Projects } from "@/components/Projects";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { Partners } from "@/components/Partners";
import { Join } from "@/components/Join";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { domains } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { resolvePhotos } from "@/lib/photos";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const domainPhotos = resolvePhotos(
    domains.map((d) => d.photo),
    t,
  );
  return (
    <>
      <Motion />
      <Header t={t.nav} lang={lang} />
      <main id="contenu">
        <Hero t={t} />
        <Marquee t={t.marquee} />
        <TerminalSection t={t} />
        <About t={t} />
        <Bureau t={t} />
        <Domains t={t.domains} photos={domainPhotos} />
        <Projects t={t} />
        <Events t={t} />
        <Gallery t={t} />
        <Partners t={t} />
        <Join t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
