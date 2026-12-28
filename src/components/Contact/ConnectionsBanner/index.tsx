import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { colors, fontSize } from "@/styles/theme";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";

function ConnectionsBanner() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} position="relative" overflow="hidden">
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        alignItems="stretch"
        minH={{ base: "auto", xl: "500px" }}
      >
        {/* Coluna 1 — fundo dourado fixo, só o texto anima */}
        <Flex
          flexDir="column"
          gap={6}
          flex={1}
          bg={colors.gold}
          px={{ base: 6, xl: 16 }}
          py={{ base: 14, xl: 20 }}
          justifyContent="center"
        >
          <Box style={fadeLeft(visible, 0)}>
            <Text
              fontSize={fontSize.sectionTitle}
              fontWeight={700}
              lineHeight={fontSize.sectionLine}
            >
              <Text as="span" color={colors.navy}>
                Conexões verdadeiras{" "}
              </Text>
              <Text as="span" color="white">
                começam com uma{" "}
              </Text>
              <Text as="span" color={colors.navy}>
                conversa
              </Text>
              <Text as="span" color="white">
                .
              </Text>
            </Text>

            <Text
              fontSize={fontSize.body}
              color="white"
              lineHeight={1.7}
              opacity={0.92}
              mt={6}
            >
              Nossa equipe vai entender seu perfil, tirar suas dúvidas e explicar o melhor
              caminho para você conhecer o Eixo de perto.
              <br />
              <br />
              Se fizer sentido para o seu momento, você poderá visitar uma Sessão e
              conhecer os Elos que fazem parte da comunidade.
            </Text>
          </Box>
        </Flex>

        {/* Coluna 2 — fundo dourado fixo, só a foto anima */}
        <Box
          w={{ base: "full", xl: "50%" }}
          minH={{ base: "380px", xl: "auto" }}
          position="relative"
          bg={colors.gold}
          flexShrink={0}
        >
          <Box position="absolute" inset={0} style={fadeRight(visible, 120)}>
            <Image
              src="/conexoes.png"
              alt="Comunidade Eixo Networking"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Box>
      </Flex>

      {/* Logo na junção das 2 colunas */}
      <Box
        position="absolute"
        left="50%"
        top="50%"
        transform="translateX(-50%) translateY(-50%)"
        display={{ base: "none", xl: "block" }}
        zIndex={10}
      >
        <Image
          src="/logo-menor-branca.png"
          alt="Eixo Networking"
          width={160}
          height={50}
          style={{ objectFit: "contain" }}
        />
      </Box>
    </Box>
  );
}

export default ConnectionsBanner;
