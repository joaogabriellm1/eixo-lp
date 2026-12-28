import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { AiOutlineTag } from "react-icons/ai";
import { BiConversation, BiUserPin } from "react-icons/bi";
import { BsCupHot } from "react-icons/bs";
import { LuMapPinCheckInside } from "react-icons/lu";
import { PiUsersThree } from "react-icons/pi";
import { useInView, fadeLeft, fadeRight, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const LEFT_ITEMS = [
  { icon: LuMapPinCheckInside, text: "Encontros presenciais em Capítulos do Eixo" },
  { icon: BiUserPin, text: "Apresentação dos Elos" },
  { icon: PiUsersThree, text: "Troca de experiências e conhecimentos" },
];

const RIGHT_ITEMS = [
  { icon: BiConversation, text: "Conversas sobre desafios reais dos negócios" },
  { icon: BsCupHot, text: "Incentivo a cafés, visitas e conexões fora da Sessão" },
  { icon: AiOutlineTag, text: "Ambiente sem obrigação de vender ou indicar" },
];

function DesktopTopics({ visible }: { visible: boolean }) {
  return (
    <Box position="relative" style={fadeUp(visible, 240)}>
      <Box
        position="absolute"
        top={0}
        bottom={0}
        left="calc(50% - 1.5px)"
        w="3px"
        bg={colors.gold}
        opacity={0.5}
        borderRadius="full"
      />
      {LEFT_ITEMS.map(({ icon: LIcon, text: lText }, i) => {
        const { icon: RIcon, text: rText } = RIGHT_ITEMS[i];
        return (
          <Box key={lText}>
            <Flex py={5}>
              <Flex flex={1} alignItems="center" gap={3} pr={8}>
                <Box flexShrink={0}><LIcon size={32} color={colors.gold} /></Box>
                <Text color={colors.white} fontWeight={400} fontSize={fontSize.body} lineHeight={1.5}>
                  {lText}
                </Text>
              </Flex>
              <Flex flex={1} alignItems="center" gap={3} pl={8}>
                <Box flexShrink={0}><RIcon size={32} color={colors.gold} /></Box>
                <Text color={colors.white} fontWeight={400} fontSize={fontSize.body} lineHeight={1.5}>
                  {rText}
                </Text>
              </Flex>
            </Flex>
            {i < LEFT_ITEMS.length - 1 && (
              <Flex>
                <Box flex={1} h="3px" bg={colors.gold} opacity={0.5} borderRadius="full" mr={8} />
                <Box flex={1} h="3px" bg={colors.gold} opacity={0.5} borderRadius="full" ml={8} />
              </Flex>
            )}
          </Box>
        );
      })}
    </Box>
  );
}

function Sessions() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.navy} px={{ base: 6, xl: 16 }} py={{ base: 10, xl: 16 }}>
      {/* Outer: coluna até 2xl, depois row */}
      <Flex
        flexDir={{ base: "column", "2xl": "row" }}
        gap={{ base: 10, "2xl": 16 }}
        alignItems={{ base: "flex-start", "2xl": "center" }}
      >
        {/* Coluna esquerda: label + texto + tópicos */}
        <Flex flexDir="column" gap={6} flex={1}>
          <SectionLabel mb={-5} style={fadeLeft(visible, 0)}>
            Sessões
          </SectionLabel>

          {/* No xl: texto e tópicos lado a lado. No 2xl: empilhados */}
          <Flex
            flexDir={{ base: "column", xl: "row", "2xl": "column" }}
            gap={{ base: 6, xl: 16, "2xl": 6 }}
            alignItems="flex-start"
          >
            {/* Texto */}
            <Flex flexDir="column" gap={4} flex={1}>
              <Text
                fontSize={fontSize.sectionTitle}
                fontWeight={700}
                lineHeight={fontSize.sectionLine}
                mb={2}
                style={fadeLeft(visible, 80)}
              >
                <Text as="span" color={colors.white}>Sessões criadas para </Text>
                <Text as="span" color={colors.gold}>aproximar pessoas</Text>
                <Text as="span" color={colors.white}> de verdade.</Text>
              </Text>

              <Text
                color={colors.white}
                fontWeight={400}
                fontSize={fontSize.body}
                lineHeight={1.6}
                opacity={0.9}
                style={fadeLeft(visible, 160)}
              >
                As Sessões do Eixo são encontros presenciais onde os Elos se apresentam,
                compartilham experiências, conversam sobre seus negócios e constroem
                relacionamentos além da troca de cartões.
                <br /><br />
                Cada encontro é pensado para gerar interação, proximidade e colaboração entre
                os participantes.
              </Text>
            </Flex>

            {/* Tópicos mobile (lista vertical) */}
            <Flex display={{ base: "flex", xl: "none" }} flexDir="column" w="full">
              {LEFT_ITEMS.flatMap(({ icon: LIcon, text: lText }, i) => {
                const { icon: RIcon, text: rText } = RIGHT_ITEMS[i];
                const isLast = i === LEFT_ITEMS.length - 1;
                return [
                  <Box key={lText} style={fadeUp(visible, 240 + i * 80)}>
                    <Flex alignItems="center" gap={3} py={4}>
                      <Box flexShrink={0}><LIcon size={28} color={colors.gold} /></Box>
                      <Text color={colors.white} fontWeight={400} fontSize="16px" lineHeight={1.5}>{lText}</Text>
                    </Flex>
                    <Box h="3px" bg={colors.gold} opacity={0.5} borderRadius="full" />
                  </Box>,
                  <Box key={rText} style={fadeUp(visible, 280 + i * 80)}>
                    <Flex alignItems="center" gap={3} py={4}>
                      <Box flexShrink={0}><RIcon size={28} color={colors.gold} /></Box>
                      <Text color={colors.white} fontWeight={400} fontSize="16px" lineHeight={1.5}>{rText}</Text>
                    </Flex>
                    {!isLast && <Box h="3px" bg={colors.gold} opacity={0.5} borderRadius="full" />}
                  </Box>,
                ];
              })}
            </Flex>

            {/* Tópicos desktop (xl+) */}
            <Box display={{ base: "none", xl: "block" }} flex={1} w="full">
              <DesktopTopics visible={visible} />
            </Box>
          </Flex>
        </Flex>

        {/* Imagem: embaixo no base/xl, à direita no 2xl */}
        <Box
          position="relative"
          w={{ base: "full", "2xl": "620px" }}
          h={{ base: "400px", xl: "620px", "2xl": "620px" }}
          borderRadius="xl"
          overflow="hidden"
          flexShrink={0}
          style={fadeRight(visible, 100)}
        >
          <Image src="/sessoes.png" alt="Sessões do Eixo" fill style={{ objectFit: "cover" }} />
        </Box>
      </Flex>
    </Box>
  );
}

export default Sessions;
