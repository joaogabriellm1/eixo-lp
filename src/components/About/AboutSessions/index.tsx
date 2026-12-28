import { Box, Flex, Text } from "@chakra-ui/react";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

const TOPICS = [
  "Pessoas comprometidas com qualidade",
  "Profissionais que cumprem o que prometem",
  "Empresários com visão de comunidade",
  "Participantes alinhados a valores de confiança",
  "Gente que quer crescer sem agir apenas por interesse",
];

function AboutSessions() {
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
          <SectionLabel fontSize="14px">
            O que significa ser uma Pessoa do Bem
          </SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
            mt={-6}
            mb={3}
          >
            <Text as="span" color={colors.navy}>
              O{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              Eixo{" "}
            </Text>
            <Text as="span" color={colors.navy}>
              é feito para{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              Pessoas do Bem
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4} mb={5}>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Ser uma Pessoa do Bem não é apenas ter uma empresa ou prestar um serviço.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              É ter compromisso com aquilo que entrega.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              É fazer parte de algo maior que o próprio negócio.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              É valorizar a confiança, palavra, presença e contribuição para a comunidade.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Por isso, o Eixo busca reunir pessoas ligadas a instituições e movimentos
              que fazem diferença na sociedade, como Rotary, Lions, Maçonaria e outras
              iniciativas que compartilham esse mesmo espírito.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              A proposta é formar uma comunidade com pessoas que querem crescer, mas
              também querem contribuir.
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
          maxW={{ xl: "calc(50% - 70px)" }}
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

export default AboutSessions;
