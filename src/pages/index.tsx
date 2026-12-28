import { GetServerSideProps } from "next";
import Head from "next/head";
import { site } from "@/styles/theme";
import { prisma } from "@/lib/prisma";
import { type Partner } from "@/components/Home/Advantages";
import CTABanner from "@/components/Layout/CTABanner";
import FAQ from "@/components/Home/FAQ";
import Steps from "@/components/Home/Steps";
import Methodology from "@/components/Home/Methodology";
import About from "@/components/Home/About";
import Portal from "@/components/Home/Portal";
import Advantages from "@/components/Home/Advantages";
import Sessions from "@/components/Home/Sessions";
import ManifestoBanner from "@/components/Layout/ManifestoBanner";
import HowItWorks from "@/components/Home/HowItWorks";
import Benefits from "@/components/Home/Benefits";
import KeyPoints from "@/components/Home/KeyPoints";
import Hero from "@/components/Home/Hero";

const PAGE_TITLE = `${site.name} — ${site.tagline}`;

export const getServerSideProps: GetServerSideProps = async () => {
  const partners = await prisma.partner.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, url: true, logoFilename: true },
  });
  return { props: { partners } };
};

export default function Home({ partners }: { partners: Partner[] }) {
  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={site.description} />
        <meta
          name="keywords"
          content="eixo networking, netweaving, comunidade empresarial, uberlândia, pessoas do bem, networking, negócios"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={site.url} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={site.url} />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={site.description} />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
        <meta property="og:locale" content="pt_BR" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content={`${site.url}${site.ogImage}`} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <Hero />
        <KeyPoints />
        <Benefits />
        <HowItWorks />
        <ManifestoBanner />
        <Sessions />
        <Advantages partners={partners} />
        <Portal />
        <Steps />
        <About />
        <Methodology />
        <FAQ />
        <CTABanner />
      </main>
    </>
  );
}
