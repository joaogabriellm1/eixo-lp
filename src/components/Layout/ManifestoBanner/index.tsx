import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight, fadeUp, fadeScale } from "@/hooks/useInView";

function ManifestoBanner() {
  const { ref, visible } = useInView();

  const LOGO = (
    <Image
      src="/logo-menor-escura.png"
      alt="Eixo Networking"
      width={100}
      height={100}
      style={{ objectFit: "contain" }}
    />
  );

  return (
    <Box ref={ref} bg="#AD9160" px={{ base: 6, xl: 16 }} py={{ base: 10, xl: 14 }}>
      {/* Mobile */}
      <Flex display={{ base: "flex", lg: "none" }} flexDir="column" gap={6}>
        <Flex alignItems="center" gap={4}>
          <Box flexShrink={0} style={fadeLeft(visible, 0)}>
            {LOGO}
          </Box>
          <Text
            fontSize="28px"
            fontWeight={700}
            lineHeight="36px"
            color="white"
            style={fadeUp(visible, 80)}
          >
            Conectando pessoas do bem a negócios com propósito.
          </Text>
        </Flex>
        <Box
          h="3px"
          bg="white"
          opacity={0.6}
          borderRadius="full"
          style={fadeScale(visible, 180)}
        />
        <Flex justifyContent="center" style={fadeUp(visible, 250)}>
          <Text
            fontSize="18px"
            fontWeight={400}
            color="white"
            lineHeight={1.6}
            opacity={0.95}
            whiteSpace="pre-line"
          >
            {`Mais do que empresas.\nUma comunidade construída sobre confiança,\nrelacionamento e impacto duradouro.`}
          </Text>
        </Flex>
      </Flex>

      {/* Desktop */}
      <Flex display={{ base: "none", lg: "flex" }} alignItems="center" gap={12}>
        <Box flexShrink={0} style={fadeLeft(visible, 0)}>
          {LOGO}
        </Box>
        <Box flex={1} style={fadeUp(visible, 100)}>
          <Text fontSize="36px" fontWeight={700} lineHeight="53px" color="white">
            Conectando pessoas do bem a negócios com propósito.
          </Text>
        </Box>
        <Box
          w="3px"
          alignSelf="stretch"
          bg="white"
          opacity={0.6}
          borderRadius="full"
          flexShrink={0}
          style={fadeScale(visible, 200)}
        />
        <Flex flex={1} justifyContent="center" style={fadeRight(visible, 200)}>
          <Text
            fontSize="18px"
            fontWeight={400}
            color="white"
            lineHeight={1.6}
            opacity={0.95}
            whiteSpace="pre-line"
          >
            {`Mais do que empresas.\nUma comunidade construída sobre confiança,\nrelacionamento e impacto duradouro.`}
          </Text>
        </Flex>
      </Flex>
    </Box>
  );
}

export default ManifestoBanner;
