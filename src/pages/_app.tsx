import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { Poppins } from "next/font/google";
import Head from "next/head";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ScrollToTopButton from "@/components/Layout/ScrollToTopButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

type ComponentWithFlags = AppProps["Component"] & { noFooter?: boolean };

export default function App({ Component, pageProps }: AppProps) {
  const noFooter = (Component as ComponentWithFlags).noFooter;
  return (
    <div className={poppins.className} style={{ overflowX: "hidden" }}>
      <Head>
        <link rel="icon" href="/api/favicon" />
      </Head>
      <ChakraProvider value={defaultSystem}>
        <Header />
        <Component {...pageProps} />
        {!noFooter && <Footer />}
        {!noFooter && <ScrollToTopButton />}
      </ChakraProvider>
    </div>
  );
}
