import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

function ChaptersSection() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      bg="white"
      px={{ base: 6, xl: 16 }}
      py={{ base: 14, xl: 20 }}
      overflow="hidden"
    >
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 16 }}
        alignItems={{ base: "flex-start", xl: "center" }}
      >
        {/* Coluna 1 — Texto */}
        <Flex flexDir="column" gap={6} flex={1} style={fadeLeft(visible, 0)}>
          <SectionLabel>Capítulos, grupos e qualidade</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
          >
            <Text as="span" color={colors.navy}>
              Uma{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              comunidade
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              construída com{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              critérios
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4}>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O Eixo acontece por meio de Capítulos e Sessões. Os Capítulos são as bases
              locais da comunidade. Dentro deles, acontecem as Sessões, que reúnem Elos em
              dias, horários e grupos definidos.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Cada Sessão pode avaliar, junto com seus participantes, questões como
              segmentos, especialidades e entrada de novos Elos, sempre com o objetivo de
              preservar a qualidade do relacionamento.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O Eixo não foi criado para reunir qualquer pessoa. A comunidade valoriza
              Pessoas do Bem, profissionais comprometidos com qualidade, confiança e
              relacionamento verdadeiro.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Por isso, existe um cuidado para manter um ambiente seguro, colaborativo e
              relevante para todos.
            </Text>
          </Flex>
        </Flex>

        {/* Coluna 2 — Imagem */}
        <Box
          w={{ base: "full", xl: "45%" }}
          h={{ base: "380px", xl: "520px" }}
          position="relative"
          borderRadius="24px"
          overflow="hidden"
          flexShrink={0}
          style={fadeRight(visible, 120)}
        >
          <Image
            src="/capitulos-section.png"
            alt="Capítulos e grupos do Eixo Networking"
            fill
            style={{ objectFit: "cover" }}
          />
        </Box>
      </Flex>
    </Box>
  );
}

export default ChaptersSection;
