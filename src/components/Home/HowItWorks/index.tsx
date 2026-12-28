import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { GiCheckMark } from "react-icons/gi";
import { useInView, fadeLeft, fadeRight, fadeScale } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import CTAButton from "@/components/UI/CTAButton";
import { colors, fontSize } from "@/styles/theme";

const TOPICS = [
  "Participe de Sessões presenciais",
  "Conheça Elos alinhados aos seus valores",
  "Compartilhe experiências e desafios reais",
  "Fortaleça sua credibilidade dentro da comunidade",
  "Crie oportunidades de forma natural",
];

function HowItWorks() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.lightBg} px={{ base: 6, xl: 16 }} py={{ base: 10, xl: 16 }}>
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 12 }}
        alignItems={{ base: "flex-start", xl: "center" }}
      >
        {/* Coluna 1 — Texto */}
        <Flex flexDir="column" gap={4} flex={1} style={fadeLeft(visible, 0)}>
          <SectionLabel mb={-4}>Como Funciona</SectionLabel>
          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
            mb={4}
          >
            <Text as="span" color={colors.navy}>
              Como o{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              Eixo gera oportunidades
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              reais?
            </Text>
          </Text>
          <Text
            fontSize={fontSize.body}
            fontWeight={400}
            color={colors.navy}
            lineHeight={1.6}
          >
            No Eixo, o negócio não vem antes da confiança.
            <br />
            As oportunidades nascem da convivência, da troca de experiências e da
            construção de relações verdadeiras entre Pessoas do Bem.
          </Text>
        </Flex>

        {/* Coluna 2 — Logo */}
        <Box flexShrink={0} display="block" mx="auto" style={fadeScale(visible, 120)}>
          <Image
            src="/logo-maior.png"
            alt="Eixo Networking"
            width={350}
            height={350}
            style={{ objectFit: "contain", display: "block" }}
          />
        </Box>

        {/* Coluna 3 — Lista + CTA */}
        <Flex flexDir="column" gap={4} flex={1} style={fadeRight(visible, 0)}>
          {TOPICS.map((topic, i) => (
            <Flex
              key={topic}
              alignItems="center"
              gap={3}
              style={fadeRight(visible, 80 + i * 60)}
            >
              <Box flexShrink={0}>
                <GiCheckMark size={20} color={colors.gold} />
              </Box>
              <Text
                fontSize="16px"
                fontWeight={500}
                color={colors.navy}
                lineHeight="30px"
              >
                {topic}
              </Text>
            </Flex>
          ))}

          <Text
            fontSize={fontSize.body}
            fontWeight={700}
            color={colors.gold}
            lineHeight="30px"
            mt={2}
            style={fadeRight(visible, 80 + TOPICS.length * 60)}
          >
            Porque as melhores oportunidades surgem quando existe confiança.
          </Text>

          <Box mt={2} style={fadeRight(visible, 80 + TOPICS.length * 60 + 80)}>
            <CTAButton
              href="/como-funciona"
              variant="navy"
              icon={<FaRegArrowAltCircleRight size={18} />}
            >
              Entenda como funciona
            </CTAButton>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
}

export default HowItWorks;
