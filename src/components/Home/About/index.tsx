import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import CTAButton from "@/components/UI/CTAButton";
import { colors, fontSize } from "@/styles/theme";

function About() {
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
        {/* Coluna 1 — Imagem */}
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
          order={{ base: 1, xl: 1 }}
          style={fadeLeft(visible, 0)}
        >
          <Box
            position="absolute"
            left={0}
            top="50%"
            transform="translateY(-50%)"
            w={{ base: "50%", xl: "320px" }}
            h={{ base: "300px", xl: "480px" }}
            bg={colors.navy}
            borderTopRightRadius="2xl"
            borderBottomRightRadius="2xl"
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
              src="/sobre.png"
              alt="Sobre o Eixo"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Box>

        {/* Coluna 2 — Texto */}
        <Flex
          flexDir="column"
          gap={4}
          flex={1}
          px={{ base: 6, xl: 16 }}
          order={{ base: 2, xl: 2 }}
          style={fadeRight(visible, 120)}
        >
          <SectionLabel>Sobre o Eixo</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
          >
            <Text as="span" color={colors.navy}>
              Mais que uma{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              rede de negócios
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              . Uma comunidade de
            </Text>
            <Text as="span" color={colors.gold}>
              {" "}
              confiança
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Text
            fontSize={{ base: "15px", xl: fontSize.body }}
            fontWeight={400}
            color={colors.navy}
            lineHeight={1.5}
          >
            O Eixo nasceu da necessidade de criar um ambiente onde empresários,
            profissionais liberais e autônomos pudessem fortalecer seus negócios sem abrir
            mão dos seus valores.
            <br />
            <br />
            Reunimos Pessoas do Bem que acreditam na força da colaboração, da confiança e
            do impacto positivo.
            <br />
            <br />
            Nosso propósito é conectar pessoas que desejam crescer profissionalmente
            enquanto fortalecem suas comunidades.
            <br />
            <br />
            Porque negócios sustentáveis são construídos por pessoas que fazem a
            diferença.
          </Text>

          <Box>
            <CTAButton
              href="/sobre"
              variant="navy"
              icon={<FaRegArrowAltCircleRight size={18} />}
              fullWidth
            >
              Conhecer nossa História
            </CTAButton>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
}

export default About;
