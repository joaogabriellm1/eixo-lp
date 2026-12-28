import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { colors, anim } from "@/styles/theme";

const SP = anim.spring;

function HowItWorksHero() {
  return (
    <Box bg={colors.lightBg} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 16 }}
        alignItems={{ base: "flex-start", xl: "center" }}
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
            <Text as="span" color={colors.gold}>
              Como o{" "}
            </Text>
            <Text as="span" color={colors.navy}>
              Eixo funciona
            </Text>
            <Text as="span" color={colors.gold}>
              .
            </Text>
          </Text>

          <Text
            fontSize="18px"
            fontWeight={400}
            color={colors.navy}
            lineHeight="28px"
            maxW="550px"
          >
            O{" "}
            <Text as="span" color={colors.gold}>
              Eixo conecta Pessoas do Bem
            </Text>{" "}
            por meio de uma{" "}
            <Text as="span" color={colors.gold}>
              metodologia
            </Text>{" "}
            baseada em{" "}
            <Text as="span" color={colors.gold}>
              netweaving
            </Text>
            , confiança e relacionamento{" "}
            <Text as="span" color={colors.gold}>
              verdadeiro
            </Text>
            .
            <br />
            <br />
            Aqui, antes de{" "}
            <Text as="span" color={colors.gold}>
              conectar empresas
            </Text>
            ,{" "}
            <Text as="span" color={colors.gold}>
              conectamos pessoas
            </Text>
            . A ideia é simples: os Elos se conhecem, constroem confiança e, como
            consequência, surgem parcerias, indicações e oportunidades mais sólidas.
          </Text>
        </Flex>

        {/* Coluna 2 — Imagem */}
        <Box
          w={{ base: "full", xl: "45%" }}
          h={{ base: "380px", xl: "440px" }}
          position="relative"
          borderRadius="36px"
          overflow="hidden"
          flexShrink={0}
          style={{ animation: `fadeInRight 0.9s ${SP} 0.2s both` }}
        >
          <Image
            src="/como-funciona.png"
            alt="Como funciona o Eixo Networking"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </Box>
      </Flex>
    </Box>
  );
}

export default HowItWorksHero;
