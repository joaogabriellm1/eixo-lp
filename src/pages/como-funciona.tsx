import Head from "next/head";
import { site } from "@/styles/theme";
import HowItWorksHero from "@/components/HowItWorks/Hero";
import BaseSection from "@/components/HowItWorks/BaseSection";
import EloSection from "@/components/HowItWorks/EloSection";
import SessionsSection from "@/components/HowItWorks/SessionsSection";
import ChaptersSection from "@/components/HowItWorks/ChaptersSection";
import JoinSteps from "@/components/HowItWorks/JoinSteps";
import DifferentialSection from "@/components/HowItWorks/DifferentialSection";
import CTASection from "@/components/HowItWorks/CTASection";

export default function ComoFunciona() {
  return (
    <>
      <Head>
        <title>Como Funciona — {site.name}</title>
        <meta
          name="description"
          content="Entenda como funciona o Eixo Networking, como participar de uma Sessão e o que esperar da sua jornada como Elo."
        />
        <meta
          name="keywords"
          content="eixo networking, como funciona, sessões, elo, capítulos, netweaving, como participar, uberlândia"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${site.url}/como-funciona`} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site.url}/como-funciona`} />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={`Como Funciona — ${site.name}`} />
        <meta
          property="og:description"
          content="Entenda como funciona o Eixo Networking, como participar de uma Sessão e o que esperar da sua jornada como Elo."
        />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
        <meta property="og:locale" content="pt_BR" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Como Funciona — ${site.name}`} />
        <meta
          name="twitter:description"
          content="Entenda como funciona o Eixo Networking, como participar de uma Sessão e o que esperar da sua jornada como Elo."
        />
        <meta name="twitter:image" content={`${site.url}${site.ogImage}`} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <HowItWorksHero />
        <BaseSection />
        <EloSection />
        <SessionsSection />
        <ChaptersSection />
        <JoinSteps />
        <DifferentialSection />
        <CTASection />
      </main>
    </>
  );
}
