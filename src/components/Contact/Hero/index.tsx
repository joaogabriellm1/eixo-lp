import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { colors, anim } from "@/styles/theme";

const SP = anim.spring;

function ContactHero() {
  return (
    <Box bg={colors.navy} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      <Flex
        flexDir={{ base: "column", lg: "row" }}
        gap={{ base: 10, lg: 16 }}
        alignItems={{ base: "flex-start", lg: "center" }}
      >
        {/* Coluna 1 — Texto */}
        <Flex
          flexDir="column"
          gap={6}
          flex={1}
          style={{ animation: `fadeInUp 0.8s ${SP} 0.05s both` }}
        >
          <Text
            fontSize={{ base: "40px", xl: "64px" }}
            fontWeight={600}
            lineHeight={{ base: "46px", xl: "59px" }}
          >
            <Text as="span" color={colors.white}>
              Fale com o{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              Eixo
            </Text>
          </Text>

          <Text
            fontSize="18px"
            fontWeight={500}
            color={colors.white}
            lineHeight="28px"
            opacity={0.92}
          >
            Quer conhecer o Eixo, visitar uma Sessão ou entender melhor <br /> como fazer
            parte da comunidade?
            <br />
            <br />
            Preencha o formulário e fale diretamente com nossa equipe <br /> pelo{" "}
            <Text as="span" fontWeight={700}>
              WhatsApp
            </Text>
            .
          </Text>
        </Flex>

        {/* Coluna 2 — Imagem */}
        <Box
          w={{ base: "full", lg: "45%" }}
          h={{ base: "380px", xl: "440px" }}
          position="relative"
          borderRadius="36px"
          overflow="hidden"
          flexShrink={0}
          style={{ animation: `fadeInRight 0.9s ${SP} 0.2s both` }}
        >
          <Image
            src="/hero-contact.png"
            alt="Entre em contato com o Eixo"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </Box>
      </Flex>
    </Box>
  );
}

export default ContactHero;
