import { Box, Flex, Text } from "@chakra-ui/react";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

const TOPICS = [
  "Fortalecimento de negócios locais",
  "Apoio a iniciativas sociais",
  "Valorização de instituições do bem",
  "Mais visibilidade para empresas comprometidas",
  "Comunidade mais conectada e participativa",
];

function ImpactSection() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      bg={colors.lightBg}
      px={{ base: 6, xl: 16 }}
      py={{ base: 14, xl: 20 }}
      overflow="hidden"
    >
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 12 }}
        alignItems="center"
      >
        {/* Coluna 1 — Texto */}
        <Flex flexDir="column" gap={6} flex={1} style={fadeLeft(visible, 0)}>
          <SectionLabel fontSize="14px">Impacto que vai além dos negócios</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
            mt={-6}
            mb={3}
          >
            <Text as="span" color={colors.gold}>
              Crescer
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              também é{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              devolver valor
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              à comunidade.
            </Text>
          </Text>

          <Flex flexDir="column" gap={4} mb={5}>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O Eixo acredita que negócios e impacto social podem caminhar juntos.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Por isso, a comunidade também contribui com iniciativas e projetos sociais
              realizados por instituições parceiras.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              A ideia é simples: fortalecer empresários e profissionais que já têm ligação
              com o bem, ao mesmo tempo em que parte desse movimento retorna para a
              comunidade local.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O resultado é uma rede que gera relacionamento, oportunidades e impacto
              positivo.
            </Text>
          </Flex>
        </Flex>

        {/* Coluna 2 — Box dourada com tópicos */}
        <Box
          bg={colors.gold}
          borderRadius="20px"
          px={{ base: 6, xl: 8 }}
          py={{ base: 8, xl: 10 }}
          flex={1}
          style={fadeRight(visible, 120)}
        >
          <Flex flexDir="column" gap={4}>
            {TOPICS.map((topic) => (
              <Flex key={topic} alignItems="flex-start" gap={3}>
                <Box flexShrink={0} mt="2px">
                  <IoIosCheckmarkCircleOutline size={22} color={colors.navy} />
                </Box>
                <Text
                  fontSize={fontSize.body}
                  color="white"
                  lineHeight={1.6}
                  fontWeight={800}
                >
                  {topic}
                </Text>
              </Flex>
            ))}
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
}

export default ImpactSection;
