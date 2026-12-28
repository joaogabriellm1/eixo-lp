import { Box, Flex, Text } from "@chakra-ui/react";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const STEPS = [
  {
    number: 1,
    title: "Preencha o formulário",
    text: "Demonstre seu interesse em conhecer o Eixo.",
  },
  {
    number: 2,
    title: "Seja uma Pessoa do bem",
    text: "Queremos entender sua história, sua atuação e seus objetivos.",
  },
  {
    number: 3,
    title: "Passe pelo processo de validação",
    text: "Avaliamos alinhamento de valores, qualidade de entrega e compromisso com a comunidade.",
  },
  {
    number: 4,
    title: "Visite uma Sessão",
    text: "Conheça a metodologia, os Elos e a dinâmica da comunidade.",
  },
  {
    number: 5,
    title: "Faça parte da rede",
    text: "Após aprovação, você passa a integrar oficialmente o Eixo e também fará parte do portal É do Bem.",
  },
];

function StepCircle({ number, size = "lg" }: { number: number; size?: "lg" | "sm" }) {
  const outer = size === "lg" ? "57px" : "34px";
  const inner = size === "lg" ? "50px" : "38px";
  return (
    <Flex
      w={outer}
      h={outer}
      borderRadius="full"
      border="1px solid"
      borderColor={colors.gold}
      bg={colors.lightBg}
      alignItems="center"
      justifyContent="center"
      flexShrink={0}
    >
      <Flex
        w={inner}
        h={inner}
        borderRadius="full"
        bg={colors.gold}
        color={colors.white}
        fontWeight={700}
        fontSize={size === "lg" ? "20px" : "16px"}
        alignItems="center"
        justifyContent="center"
      >
        {number}
      </Flex>
    </Flex>
  );
}

function Steps() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.lightBg} px={{ base: 6, xl: 16 }} py={{ base: 10, xl: 16 }}>
      <Flex
        flexDir="column"
        alignItems="center"
        textAlign="center"
        gap={3}
        mb={{ base: 10, xl: 14 }}
      >
        <SectionLabel style={fadeUp(visible, 0)}>Passo a Passo</SectionLabel>
        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          style={fadeUp(visible, 80)}
        >
          <Text as="span" color={colors.navy}>
            Como{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            entrar
          </Text>
          <Text as="span" color={colors.navy}>
            {" "}
            para o{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            Eixo
          </Text>
        </Text>
        <Text
          fontSize={{ base: "15px", xl: fontSize.body }}
          fontWeight={400}
          color={colors.navy}
          lineHeight={1.5}
          maxW="800px"
          style={fadeUp(visible, 160)}
        >
          A entrada no Eixo acontece por um processo simples, mas cuidadoso.
          <br />O objetivo é conhecer cada interessado e preservar a qualidade da
          comunidade.
        </Text>
      </Flex>

      {/* Desktop */}
      <Box display={{ base: "none", lg: "block" }} mx="auto" style={fadeUp(visible, 240)}>
        <Flex alignItems="flex-start">
          {STEPS.map((step, index) => (
            <Flex
              key={step.number}
              flex={1}
              flexDir="column"
              alignItems="center"
              textAlign="center"
              position="relative"
            >
              {index > 0 && (
                <Box
                  position="absolute"
                  top="28px"
                  left={0}
                  right="calc(50% + 37px)"
                  h="2px"
                  bg={colors.gold}
                  opacity={0.4}
                />
              )}
              {index < STEPS.length - 1 && (
                <Box
                  position="absolute"
                  top="28px"
                  left="calc(50% + 37px)"
                  right={0}
                  h="2px"
                  bg={colors.gold}
                  opacity={0.4}
                />
              )}
              <Box position="relative" zIndex={1}>
                <StepCircle number={step.number} />
              </Box>
              <Text
                mt={4}
                fontWeight={700}
                fontSize={fontSize.body}
                color={colors.navy}
                lineHeight="22px"
                mb={1}
              >
                {step.title}
              </Text>
              <Text
                fontSize="16px"
                fontWeight={400}
                color={colors.navy}
                lineHeight="22px"
              >
                {step.text}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Box>

      {/* Mobile */}
      <Flex
        display={{ base: "flex", lg: "none" }}
        flexDir="column"
        alignItems="center"
        mx="auto"
        style={fadeUp(visible, 240)}
      >
        {STEPS.map((step, index) => (
          <Flex key={step.number} flexDir="column" alignItems="center" textAlign="center">
            <StepCircle number={step.number} />
            <Text
              fontWeight={700}
              fontSize={fontSize.body}
              color={colors.navy}
              lineHeight="22px"
              mt={3}
              mb={1}
            >
              {step.title}
            </Text>
            <Text
              fontSize="16px"
              fontWeight={400}
              color={colors.navy}
              lineHeight="22px"
              maxW="260px"
            >
              {step.text}
            </Text>
            {index < STEPS.length - 1 && (
              <Box w="2px" h="40px" bg={colors.gold} opacity={0.4} my={3} />
            )}
          </Flex>
        ))}
      </Flex>
    </Box>
  );
}

export default Steps;
