import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

const TOPICS = [
  "Apresentação dos participantes presentes",
  "Destaque de um Elo: apresentação aprofundada do negócio",
  "Troca de experiências e aprendizados entre os Elos",
  "Conversas sobre oportunidades e possíveis conexões",
  "Dinâmicas de networking dirigido entre os participantes",
  "Encerramento com networking livre e descontraído",
];

function SessionsSection() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      bg={colors.lightBg}
      px={{ base: 6, xl: 16 }}
      py={{ base: 14, xl: 20 }}
      overflow="hidden"
    >
      {/* Linha 1 — 2 colunas */}
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 12 }}
        alignItems="center"
        mb={{ base: 10, xl: 12 }}
      >
        {/* Coluna 1 — Texto */}
        <Flex flexDir="column" gap={6} flex={1} style={fadeLeft(visible, 0)}>
          <SectionLabel>Como são as Sessões</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
            mt={-7}
            mb={3}
          >
            <Text as="span" color={colors.navy}>
              Sessões{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              criadas
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              para gerar{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              proximidade
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4} mb={5}>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              As Sessões do Eixo são encontros presenciais criados para aproximar Pessoas
              do Bem, fortalecer relacionamentos e gerar oportunidades por meio da
              convivência.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Elas não foram pensadas para serem reuniões frias, repetitivas ou focadas
              apenas em números. Cada encontro tem uma dinâmica leve, produtiva e
              participativa, onde os Elos se apresentam, compartilham experiências e
              conversam sobre seus negócios.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Mais do que falar sobre o que cada um vende, a Sessão ajuda as pessoas a
              entenderem quem você é, como você trabalha e por que podem confiar em você.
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
          style={fadeRight(visible, 120)}
        >
          <Text
            fontSize="20px"
            fontWeight={700}
            color={colors.navy}
            mb={6}
            lineHeight={1.4}
          >
            O que acontece em uma Sessão:
          </Text>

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

      {/* Linha 2 — Box azul */}
      <Box
        bg={colors.navy}
        borderRadius="20px"
        px={{ base: 6, xl: 12 }}
        py={{ base: 8, xl: 10 }}
        style={fadeUp(visible, 200)}
      >
        <Flex
          flexDir={{ base: "column", xl: "row" }}
          gap={{ base: 8, xl: 14 }}
          alignItems="center"
        >
          {/* Logo */}
          <Box flexShrink={0}>
            <Image
              src="/logo-menor-branca.png"
              alt="Eixo Networking"
              width={105}
              height={105}
              style={{ objectFit: "contain" }}
            />
          </Box>

          {/* Texto */}
          <Text
            fontSize={{ base: "24px", xl: "36px" }}
            fontWeight={700}
            color="white"
            lineHeight={{ base: "32px", xl: "36px" }}
          >
            A Sessão é o começo. O relacionamento continua depois, em conversas, cafés,
            visitas e trocas que fortalecem a confiança entre os Elos.
          </Text>
        </Flex>
      </Box>
    </Box>
  );
}

export default SessionsSection;
