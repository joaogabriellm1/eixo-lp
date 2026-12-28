import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const CARDS = [
  {
    title: "Confiança",
    description: "Relacionamentos fortes dependem de coerência, entrega e respeito.",
  },
  {
    title: "Colaboração",
    description: "Quando pessoas boas se aproximam, todos têm a chance de crescer.",
  },
  {
    title: "Presença",
    description:
      "Relacionamento não se constrói de forma distante. Ele nasce da convivência.",
  },
  {
    title: "Compromisso",
    description:
      "Valorizamos pessoas que levam a sério sua entrega, sua palavra e sua participação.",
  },
  {
    title: "Propósito",
    description:
      "O crescimento individual também pode gerar impacto positivo para a comunidade.",
  },
  {
    title: "Qualidade",
    description:
      "A comunidade precisa ser formada por pessoas que entregam bem e preservam a confiança do grupo.",
  },
];

function ValuesSection() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.lightBg} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      {/* Cabeçalho */}
      <Flex
        flexDir="column"
        gap={4}
        mb={{ base: 10, xl: 14 }}
        alignItems="center"
        textAlign="center"
        style={fadeUp(visible, 0)}
      >
        <SectionLabel>O que acreditamos</SectionLabel>

        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          mt={-4}
        >
          <Text as="span" color={colors.navy}>
            Os{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            valores
          </Text>
          <Text as="span" color={colors.navy}>
            {" "}
            que sustentam o{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            Eixo
          </Text>
          <Text as="span" color={colors.navy}>
            .
          </Text>
        </Text>

        <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
          O Eixo foi construído sobre princípios simples, mas muito importantes para
          manter uma <br /> comunidade saudável, confiável e duradoura.
        </Text>
      </Flex>

      {/* 6 cards em grid 3 colunas */}
      <Box
        display="grid"
        gridTemplateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          xl: "repeat(3, 1fr)",
        }}
        gap={5}
        style={fadeUp(visible, 160)}
      >
        {CARDS.map(({ title, description }) => (
          <Flex
            key={title}
            bg="white"
            borderRadius="16px"
            px={6}
            py={6}
            gap={5}
            alignItems="center"
          >
            <Box flexShrink={0} w="62px" h="62px" position="relative">
              <Image
                src="/logo-menor-e.png"
                alt={title}
                fill
                style={{ objectFit: "contain" }}
              />
            </Box>
            <Flex flexDir="column" gap={2}>
              <Text
                fontWeight={700}
                fontSize="18px"
                color={colors.navy}
                lineHeight="32px"
              >
                {title}
              </Text>
              <Text fontWeight={400} fontSize="18px" color={colors.navy} lineHeight={1.6}>
                {description}
              </Text>
            </Flex>
          </Flex>
        ))}
      </Box>
    </Box>
  );
}

export default ValuesSection;
