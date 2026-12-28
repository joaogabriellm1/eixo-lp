import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

function NetweavingSection() {
  const { ref, visible } = useInView();

  return (
    <Box bg={colors.navy} overflow="hidden">
      <Flex ref={ref} flexDir={{ base: "column", xl: "row" }} alignItems="stretch">
        {/* Coluna esquerda — Imagem */}
        <Flex
          flex={1}
          alignItems="center"
          justifyContent="center"
          px={{ base: 6, xl: 10 }}
          py={{ base: 10, xl: 20 }}
          style={fadeLeft(visible, 0)}
        >
          <Box
            position="relative"
            w="full"
            h={{ base: "380px", xl: "650px" }}
            borderRadius="2xl"
            overflow="hidden"
            boxShadow="xl"
          >
            <Image
              src="/sobre-netweaving.png"
              alt="Netweaving"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Flex>

        {/* Coluna direita — Texto */}
        <Flex
          flex={1}
          flexDir="column"
          gap={5}
          px={{ base: 6, xl: 16 }}
          py={{ base: 14, xl: 20 }}
          style={fadeRight(visible, 120)}
        >
          <SectionLabel color="white">Nossa essência</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
          >
            <Text as="span" color={colors.gold}>
              Netweaving:
            </Text>
            <Text as="span" color="white">
              {" "}
              a evolução do networking tradicional.
            </Text>
          </Text>

          <Flex flexDir="column" gap={4} mb={5}>
            <Text fontSize={fontSize.body} color="white" lineHeight={1.7} opacity={0.92}>
              O Eixo usa o netweaving como base da sua metodologia.
            </Text>
            <Text fontSize={fontSize.body} color="white" lineHeight={1.7} opacity={0.92}>
              Enquanto o networking tradicional costuma focar em contato, indicação e
              resultado imediato, o netweaving valoriza a construção de relacionamento
              antes da oportunidade comercial.
            </Text>
            <Text fontSize={fontSize.body} color="white" lineHeight={1.7} opacity={0.92}>
              Isso significa que o foco está em conhecer pessoas, entender histórias,
              compartilhar experiências e construir confiança ao longo do tempo.
            </Text>
            <Text fontSize={fontSize.body} color="white" lineHeight={1.7} opacity={0.92}>
              No Eixo, ninguém participa apenas para vender. Participa para se relacionar,
              colaborar, aprender, contribuir e crescer junto.
            </Text>
          </Flex>
        </Flex>
      </Flex>

      {/* Gold box — desktop: sobrepõe a imagem à esquerda */}
      <Box
        display={{ base: "none", xl: "block" }}
        position="relative"
        zIndex={2}
        mt={{ xl: "-90px", "2xl": "-180px" }}
        ml="auto"
        mr={16}
        w="75%"
        mb={20}
      >
        <Box bg={colors.gold} borderRadius="20px" px={12} py={8}>
          <Flex flexDir="row" gap={10} alignItems="center">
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
              fontSize={{ base: "20px", xl: "28px" }}
              fontWeight={700}
              color="white"
              lineHeight={1.4}
            >
              No Eixo, ninguém participa apenas para vender. Participa para se relacionar,
              colaborar e crescer junto.
            </Text>
          </Flex>
        </Box>
      </Box>

      {/* Gold box — mobile */}
      <Box
        display={{ base: "block", xl: "none" }}
        bg={colors.gold}
        borderRadius="20px"
        px={6}
        py={6}
        mx={6}
        mb={14}
      >
        <Flex
          flexDir={{ base: "column", sm: "row" }}
          gap={4}
          alignItems={{ base: "center", sm: "left" }}
        >
          <Image
            src="/logo-menor-branca.png"
            alt="Eixo Networking"
            width={80}
            height={80}
            style={{ objectFit: "contain" }}
          />
          <Text fontSize="18px" fontWeight={700} color="white" lineHeight={1.4}>
            No Eixo, a venda não vem antes da confiança. Ela nasce como consequência dela.
          </Text>
        </Flex>
      </Box>
    </Box>
  );
}

export default NetweavingSection;
