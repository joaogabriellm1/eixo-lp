import Head from "next/head";
import { site } from "@/styles/theme";
import ContactHero from "@/components/Contact/Hero";
import ContactForm from "@/components/Contact/ContactForm";
import ConnectionsBanner from "@/components/Contact/ConnectionsBanner";
import InfoCards from "@/components/Contact/InfoCards";

export default function Contato() {
  return (
    <>
      <Head>
        <title>Contato — {site.name}</title>
        <meta
          name="description"
          content="Entre em contato com o Eixo Networking. Preencha o formulário ou fale diretamente com nossa equipe pelo WhatsApp."
        />
        <meta
          name="keywords"
          content="eixo networking, contato, whatsapp, fale conosco, uberlândia, comunidade empresarial"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${site.url}/contato`} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site.url}/contato`} />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={`Contato — ${site.name}`} />
        <meta
          property="og:description"
          content="Entre em contato com o Eixo Networking. Preencha o formulário ou fale diretamente com nossa equipe pelo WhatsApp."
        />
        <meta property="og:image" content={`${site.url}${site.ogImage}`} />
        <meta property="og:locale" content="pt_BR" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Contato — ${site.name}`} />
        <meta
          name="twitter:description"
          content="Entre em contato com o Eixo Networking. Preencha o formulário ou fale diretamente com nossa equipe pelo WhatsApp."
        />
        <meta name="twitter:image" content={`${site.url}${site.ogImage}`} />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <ContactHero />
        <ContactForm />
        <ConnectionsBanner />
        <InfoCards />
      </main>
    </>
  );
}
