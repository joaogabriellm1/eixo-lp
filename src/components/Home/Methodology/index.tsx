import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

function Methodology() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      position="relative"
      bg={colors.offWhite}
      overflow="hidden"
      py={{ base: 6, xl: 20 }}
    >
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        alignItems="center"
        gap={{ base: 10, xl: 16 }}
      >
        {/* Coluna 1 — Texto */}
        <Flex
          flexDir="column"
          gap={4}
          flex={1}
          px={{ base: 6, xl: 16 }}
          style={fadeLeft(visible, 0)}
        >
          <SectionLabel>Metodologia / Autoridade</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
          >
            <Text as="span" color={colors.navy}>
              Uma{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              metodologia
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              construída sobre{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              confiança
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4}>
            <Text
              fontSize={{ base: "15px", xl: fontSize.body }}
              fontWeight={400}
              color={colors.navy}
              lineHeight={1.5}
            >
              O Eixo nasceu da experiência prática com comunidades empresariais e da
              percepção de que o relacionamento verdadeiro precisa voltar ao centro das
              conexões profissionais.
            </Text>
            <Text
              fontSize={{ base: "15px", xl: fontSize.body }}
              fontWeight={400}
              color={colors.navy}
              lineHeight={1.5}
            >
              Observamos os acertos, aprendemos com as limitações dos modelos tradicionais
              e desenvolvemos uma metodologia própria baseada em netweaving, colaboração e
              confiança.
            </Text>
            <Text
              fontSize={{ base: "15px", xl: fontSize.body }}
              fontWeight={400}
              color={colors.navy}
              lineHeight={1.5}
            >
              Aqui, o foco não está apenas em gerar indicações.
              <br />O foco está em criar uma comunidade forte, formada por Pessoas do Bem,
              Elos comprometidos e relações que podem durar por muitos anos.
            </Text>
          </Flex>
        </Flex>

        {/* Coluna 2 — Imagem */}
        <Box
          flex={1}
          position="relative"
          display="flex"
          alignItems="center"
          justifyContent="center"
          w={{ base: "full", xl: "auto" }}
          minH={{ base: "440px", xl: "auto" }}
          py={{ base: 10, xl: 0 }}
          pr={{ base: 6, xl: 0 }}
          pl={{ base: 6, xl: 0 }}
          style={fadeRight(visible, 120)}
        >
          <Box
            position="absolute"
            right={0}
            top="50%"
            transform="translateY(-50%)"
            w={{ base: "50%", xl: "320px" }}
            h={{ base: "300px", xl: "480px" }}
            bg={colors.navy}
            borderTopLeftRadius="2xl"
            borderBottomLeftRadius="2xl"
          />
          <Box
            position="relative"
            zIndex={1}
            w={{ base: "full", xl: "550px" }}
            h={{ base: "380px", xl: "560px" }}
            borderRadius="xl"
            overflow="hidden"
            boxShadow="xl"
          >
            <Image
              src="/metodologia.png"
              alt="Metodologia do Eixo"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Box>
      </Flex>
    </Box>
  );
}

export default Methodology;
