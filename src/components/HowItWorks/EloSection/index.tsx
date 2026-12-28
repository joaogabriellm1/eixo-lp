import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

function EloSection() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      bg={colors.navy}
      px={{ base: 6, xl: 16 }}
      py={{ base: 14, xl: 20 }}
      overflow="hidden"
    >
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 16 }}
        alignItems={{ base: "flex-start", xl: "center" }}
      >
        {/* Coluna 1 — Imagem */}
        <Box
          w={{ base: "full", xl: "45%" }}
          h={{ base: "380px", xl: "520px" }}
          position="relative"
          borderRadius="24px"
          overflow="hidden"
          flexShrink={0}
          style={fadeLeft(visible, 0)}
        >
          <Image
            src="/pessoas-negocios.png"
            alt="Elos da comunidade Eixo Networking"
            fill
            style={{ objectFit: "cover" }}
          />
        </Box>

        {/* Coluna 2 — Texto */}
        <Flex flexDir="column" gap={6} flex={1} style={fadeRight(visible, 120)}>
          <SectionLabel color={colors.gold}>Pessoas antes dos negócios</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
          >
            <Text as="span" color={colors.white}>
              Cada{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              participante
            </Text>
            <Text as="span" color={colors.white}>
              {" "}
              é{" "}
            </Text>
            <br />
            <Text as="span" color={colors.white}>
              um{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              Elo
            </Text>
            <Text as="span" color={colors.white}>
              {" "}
              da{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              comunidade
            </Text>
            <Text as="span" color={colors.white}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4}>
            <Text fontSize={fontSize.body} color={colors.white} lineHeight={1.7}>
              No Eixo, os participantes são chamados de Elos porque cada pessoa fortalece
              a corrente da comunidade.
            </Text>

            <Text fontSize={fontSize.body} color={colors.white} lineHeight={1.7}>
              Um Elo não está ali apenas para vender ou receber indicações. Ele participa
              para construir confiança, colaborar, aprender, contribuir e ser lembrado de
              forma natural.
            </Text>

            <Text fontSize={fontSize.body} color={colors.white} lineHeight={1.7}>
              Quando os Elos passam a se conhecer melhor, entendem a entrega uns dos
              outros e confiam no trabalho realizado, as oportunidades começam a surgir
              com mais naturalidade.
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  );
}

export default EloSection;
