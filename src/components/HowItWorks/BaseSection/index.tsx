import { Box, Flex, Text } from "@chakra-ui/react";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

function BaseSection() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg="white" px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      <Flex
        flexDir="column"
        alignItems="center"
        textAlign="center"
        gap={6}
        maxW="760px"
        mx="auto"
      >
        <Box style={fadeUp(visible, 0)}>
          <SectionLabel>A Base do Eixo</SectionLabel>
        </Box>

        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          whiteSpace={{ base: "normal", xl: "nowrap" }}
          style={fadeUp(visible, 80)}
        >
          <Text as="span" color={colors.navy}>
            Tudo{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            começa
          </Text>
          <Text as="span" color={colors.navy}>
            {" "}
            pelo relacionamento.
          </Text>
        </Text>

        <Flex flexDir="column" gap={5} style={fadeUp(visible, 160)}>
          <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
            No Eixo, o foco não está em vender a qualquer custo.
          </Text>

          <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
            O foco está em criar um ambiente onde empresários, profissionais liberais e
            autônomos possam se aproximar, trocar experiências e construir relações
            profissionais mais verdadeiras.
          </Text>

          <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
            Por isso, usamos o{" "}
            <Text as="span" fontWeight={600}>
              netweaving
            </Text>{" "}
            como base: uma forma de conexão que valoriza colaboração, confiança e
            construção de vínculos duradouros.
          </Text>

          <Text
            fontSize={fontSize.body}
            fontWeight={600}
            color={colors.navy}
            lineHeight={1.7}
          >
            No Eixo, o negócio é consequência do relacionamento.
          </Text>
        </Flex>
      </Flex>
    </Box>
  );
}

export default BaseSection;
