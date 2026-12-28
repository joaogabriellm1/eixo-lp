import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const GoldBoxContent = () => (
  <Flex
    flexDir={{ base: "column", md: "row" }}
    gap={{ base: 6, xl: 10 }}
    alignItems="center"
  >
    <Box flexShrink={0}>
      <Image
        src="/logo-menor-branca.png"
        alt="Eixo Networking"
        width={95}
        height={95}
        style={{ objectFit: "contain" }}
      />
    </Box>
    <Text
      fontSize={{ base: "20px", md: "28px" }}
      fontWeight={700}
      color="white"
      lineHeight={1.4}
      textAlign={{ base: "center", md: "left" }}
    >
      O Eixo existe para unir relacionamento empresarial, confiança e impacto local.
    </Text>
  </Flex>
);

function OriginSection() {
  const { ref, visible } = useInView();

  return (
    <Box bg="white" overflow="hidden">
      <Flex ref={ref} flexDir={{ base: "column", xl: "row" }} alignItems="stretch">
        {/* Coluna esquerda — Texto */}
        <Flex
          flexDir="column"
          gap={5}
          flex={1}
          px={{ base: 6, xl: 16 }}
          py={{ base: 14, xl: 20 }}
          style={fadeLeft(visible, 0)}
        >
          <SectionLabel>Por que o Eixo nasceu</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
          >
            <Text as="span" color={colors.navy}>
              O{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              Eixo
            </Text>
            <Text as="span" color={colors.navy}>
              nasceu de uma necessidade{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              real
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4} mb={8}>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Muitos empresários participam de instituições que ajudam a comunidade, como
              Rotary, Lions, Maçonaria e outras organizações do bem.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              São pessoas que já dedicam tempo, energia e recursos para gerar impacto
              positivo. Mas, muitas vezes, esses mesmos empresários sentem falta de um
              ambiente onde também possam fortalecer seus negócios de forma saudável,
              confiável e verdadeira.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O Eixo nasceu para preencher esse espaço.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Criamos uma comunidade onde pessoas que já fazem o bem também podem se
              conectar, trocar experiências, construir confiança e gerar oportunidades de
              negócio — sem pressão, sem obrigação e sem perder seus valores.
            </Text>
          </Flex>
        </Flex>

        {/* Coluna direita — imagem + gold box no mobile */}
        <Box
          flex={1}
          position="relative"
          bg="white"
          mt={{ base: 0, xl: 14 }}
          pb={{ base: 12, xl: 28 }}
          style={fadeRight(visible, 120)}
        >
          {/* Bloco azul: mobile = 50% direita | desktop = toda coluna com gap à esquerda */}
          <Box
            position="absolute"
            right={0}
            top={0}
            bottom={{ base: 12, xl: -20 }}
            left={{ base: "auto", xl: 40 }}
            w={{ base: "50%", xl: "auto" }}
            bg={colors.navy}
            borderTopLeftRadius="2xl"
            borderBottomLeftRadius="2xl"
            zIndex={0}
          />

          <Flex
            flexDir="column"
            position="relative"
            zIndex={1}
            px={{ base: 6, xl: 10 }}
            py={{ base: 10, xl: 20 }}
            gap={8}
          >
            {/* Imagem */}
            <Box
              position="relative"
              w="full"
              h={{ base: "380px", xl: "520px" }}
              borderRadius="xl"
              overflow="hidden"
              boxShadow="xl"
            >
              <Image
                src="/eixo-nasceu.png"
                alt="Origem do Eixo"
                fill
                style={{ objectFit: "cover" }}
              />
            </Box>

            {/* Gold box — apenas mobile */}
            <Box
              display={{ base: "block", xl: "none" }}
              bg={colors.gold}
              borderRadius="20px"
              px={6}
              py={6}
            >
              <GoldBoxContent />
            </Box>
          </Flex>
        </Box>
      </Flex>

      {/* Gold box — apenas desktop: 75% de largura, sobrepõe o azul */}
      <Box
        display={{ base: "none", xl: "block" }}
        w="75%"
        position="relative"
        zIndex={2}
        mt="-80px"
        bg={colors.gold}
        borderRadius="20px"
        px={12}
        py={6}
        ml={16}
        mb={20}
      >
        <GoldBoxContent />
      </Box>
    </Box>
  );
}

export default OriginSection;
