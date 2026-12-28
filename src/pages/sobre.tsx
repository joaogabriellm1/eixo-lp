import Head from "next/head";
import { site } from "@/styles/theme";
import AboutHero from "@/components/About/Hero";
import OriginSection from "@/components/About/OriginSection";
import CommunitySection from "@/components/About/CommunitySection";
import NetweavingSection from "@/components/About/NetweavingSection";
import AboutSessions from "@/components/About/AboutSessions";
import ValuesSection from "@/components/About/ValuesSection";
import NoPressureSection from "@/components/About/NoPressureSection";
import EixoEdobSection from "@/components/About/EixoEdobSection";
import ImpactSection from "@/components/About/ImpactSection";

export default function Sobre() {
  return (
    <>
      <Head>
        <title>Sobre — {site.name}</title>
        <meta
          name="description"
          content="Conheça o Eixo Networking: uma comunidade de Pessoas do Bem baseada em netweaving, relacionamento verdadeiro e propósito local."
        />
        <meta
          name="keywords"
          content="eixo networking, sobre o eixo, netweaving, comunidade empresarial, pessoas do bem, uberlândia, relacionamento empresarial"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${site.url}/sobre`} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site.url}/sobre`} />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={`Sobre — ${site.name}`} />
        <meta
          property="og:description"
          content="Conheça o Eixo Networking: uma comunidade de Pessoas do Bem baseada em netweaving, relacionamento verdadeiro e propósito local."
        />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
        <meta property="og:locale" content="pt_BR" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Sobre — ${site.name}`} />
        <meta
          name="twitter:description"
          content="Conheça o Eixo Networking: uma comunidade de Pessoas do Bem baseada em netweaving, relacionamento verdadeiro e propósito local."
        />
        <meta name="twitter:image" content={`${site.url}${site.ogImage}`} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <AboutHero />
        <OriginSection />
        <CommunitySection />
        <NetweavingSection />
        <AboutSessions />
        <ValuesSection />
        <NoPressureSection />
        <EixoEdobSection />
        <ImpactSection />
      </main>
    </>
  );
}
