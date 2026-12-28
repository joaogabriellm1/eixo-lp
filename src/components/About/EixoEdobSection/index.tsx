import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { BsArrowRight, BsFillChatLeftHeartFill } from "react-icons/bs";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

function EixoEdobSection() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.navy} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      {/* Linha 1 — Header centrado */}
      <Flex
        flexDir="column"
        alignItems="center"
        textAlign="center"
        gap={5}
        mb={{ base: 12, xl: 16 }}
        style={fadeUp(visible, 0)}
      >
        <SectionLabel color="white">Eixo e É do Bem</SectionLabel>

        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
        >
          <Text as="span" color={colors.gold}>
            O Eixo
          </Text>
          <Text as="span" color="white">
            {" "}
            conecta.{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            O É do Bem
          </Text>
          <Text as="span" color="white">
            {" "}
            amplia.
          </Text>
        </Text>

        <Flex flexDir="column" gap={3}>
          <Text fontSize={fontSize.body} color="white" lineHeight={1.7} opacity={0.9}>
            O Eixo é a comunidade onde os Elos se conectam, convivem, são validados e
            fortalecem seus relacionamentos. <br /> O É do Bem é o portal público que
            amplia a visibilidade desses profissionais e empresas para a comunidade.
          </Text>
        </Flex>
      </Flex>

      {/* Linha 2 — Dois boxes + conector */}
      <Flex
        alignItems="center"
        justifyContent="center"
        mb={{ base: 12, xl: 16 }}
        style={fadeUp(visible, 160)}
      >
        {/* Box esquerdo — Eixo */}
        <Flex
          bg="white"
          borderRadius="2xl"
          p={{ base: 5, xl: 8 }}
          alignItems="center"
          justifyContent="center"
          flexShrink={0}
          w={{ base: "130px", xl: "180px" }}
          h={{ base: "130px", xl: "180px" }}
        >
          <Box
            position="relative"
            w={{ base: "90px", xl: "130px" }}
            h={{ base: "90px", xl: "130px" }}
          >
            <Image
              src="/logo-maior.png"
              alt="Eixo Networking"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box>
        </Flex>

        {/* Conector — linha pontilhada branca + círculo dourado + seta abaixo */}
        <Flex
          flexDir="column"
          alignItems="center"
          w={{ base: "100px", xl: "200px" }}
          flexShrink={0}
          gap={1}
        >
          {/* Linha + círculo */}
          <Flex alignItems="center" w="full" mt={20}>
            <Box
              flex={1}
              h={0}
              opacity={0.35}
              style={{ borderTop: "2px dashed white" }}
            />
            <Flex
              w={{ base: "42px", xl: "52px" }}
              h={{ base: "42px", xl: "52px" }}
              bg={colors.gold}
              borderRadius="full"
              flexShrink={0}
              alignItems="center"
              justifyContent="center"
            >
              <BsFillChatLeftHeartFill size={24} color="white" />
            </Flex>
            <Box
              flex={1}
              h={0}
              opacity={0.35}
              style={{ borderTop: "2px dashed white" }}
            />
          </Flex>
          {/* Seta abaixo do círculo */}
          <BsArrowRight size={70} color="#FFFFFF" />
        </Flex>

        {/* Box direito — É do Bem */}
        <Flex
          bg="white"
          borderRadius="2xl"
          p={{ base: 5, xl: 8 }}
          alignItems="center"
          justifyContent="center"
          flexShrink={0}
          w={{ base: "130px", xl: "180px" }}
          h={{ base: "130px", xl: "180px" }}
        >
          <Box
            position="relative"
            w={{ base: "90px", xl: "130px" }}
            h={{ base: "90px", xl: "130px" }}
          >
            <Image
              src="/logo-maior-edobem.png"
              alt="É do Bem"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box>
        </Flex>
      </Flex>

      {/* Linha 3 — Box dourada */}
      <Box
        bg={colors.gold}
        borderRadius="20px"
        px={{ base: 6, xl: 12 }}
        py={{ base: 6, xl: 8 }}
        style={fadeUp(visible, 280)}
      >
        <Flex
          flexDir={{ base: "column", md: "row" }}
          gap={{ base: 4, xl: 10 }}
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
            fontSize={{ base: "24px", xl: "36px" }}
            fontWeight={700}
            color="white"
            lineHeight={1.4}
          >
            O relacionamento começa no Eixo e ganha visibilidade no É do Bem.
          </Text>
        </Flex>
      </Box>
    </Box>
  );
}

export default EixoEdobSection;
