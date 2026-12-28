import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const POINTS: { title: string; text: string }[] = [
  {
    title: "Sem metas forçadas",
    text: "A participação não é baseada em números ou obrigações de indicação.",
  },
  {
    title: "Sem relacionamento artificial",
    text: "As conexões são construídas com tempo, conversa e convivência.",
  },
  {
    title: "Sem foco apenas em vender",
    text: "O objetivo é criar relações que possam gerar valor por muitos anos.",
  },
  {
    title: "Com validação",
    text: "A comunidade preserva critérios para manter qualidade e confiança.",
  },
];

function NoPressureSection() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      bg="white"
      px={{ base: 6, xl: 16 }}
      py={{ base: 14, xl: 20 }}
      overflow="hidden"
    >
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 16 }}
        alignItems={{ base: "flex-start", xl: "center" }}
      >
        {/* Coluna 1 — Texto */}
        <Flex flexDir="column" flex={1} style={fadeLeft(visible, 0)}>
          <SectionLabel>O que torna o Eixo diferente</SectionLabel>

          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
          >
            <Text as="span" color={colors.navy}>
              Uma{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              comunidade
            </Text>
            <Text as="span" color={colors.navy}>
              {" "}
              sem pressão por{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              indicação
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4} mt={6} mb={2}>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O Eixo não foi criado para transformar participantes em vendedores uns dos
              outros.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Aqui, ninguém precisa indicar por obrigação, cumprir metas forçadas ou
              manter uma relação apenas por interesse.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              A proposta é diferente: criar uma cultura onde as pessoas se conhecem de
              verdade.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Quando você conhece um Elo, entende como ele trabalha e confia na entrega
              dele, a indicação se torna natural.
            </Text>
          </Flex>

          {/* Linha dourada justify-between */}
          <Flex justifyContent="space-between" alignItems="center">
            <Text
              fontSize={{ base: "18px", xl: "22px" }}
              fontWeight={700}
              color={colors.gold}
            >
              Não é pressão.
            </Text>
            <Text
              fontSize={{ base: "18px", xl: "22px" }}
              fontWeight={700}
              color={colors.gold}
            >
              É confiança.
            </Text>
          </Flex>
        </Flex>

        {/* Coluna 2 — Imagem + grid */}
        <Flex flex={1} flexDir="column" gap={8} style={fadeRight(visible, 120)}>
          {/* Linha 1 — Imagem */}
          <Box
            position="relative"
            w="full"
            h={{ base: "280px", xl: "400px" }}
            borderRadius="2xl"
            overflow="hidden"
            boxShadow="lg"
          >
            <Image
              src="/eixo-diferente.png"
              alt="O que torna o Eixo diferente"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>

          {/* Mobile — coluna única com dividers */}
          <Flex display={{ base: "flex", sm: "none" }} flexDir="column">
            {POINTS.map(({ title, text }, i) => (
              <Box key={title}>
                <Flex py={4} flexDir="column" gap={1}>
                  <Text
                    fontSize="16px"
                    fontWeight={700}
                    color={colors.navy}
                    lineHeight={1.4}
                  >
                    {title}
                  </Text>
                  <Text
                    fontSize="14px"
                    fontWeight={400}
                    color={colors.navy}
                    lineHeight={1.6}
                    opacity={0.8}
                  >
                    {text}
                  </Text>
                </Flex>
                {i < POINTS.length - 1 && (
                  <Box h="3px" bg={colors.gold} opacity={0.5} borderRadius="full" />
                )}
              </Box>
            ))}
          </Flex>

          {/* sm+ — grid 2x2 com dividers estilo Sessions */}
          <Box display={{ base: "none", sm: "block" }} position="relative">
            {/* Divider vertical central — altura total */}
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

            {/* Linha 1 */}
            <Flex py={5}>
              <Flex flex={1} flexDir="column" gap={1} pr={8}>
                <Text
                  fontSize="16px"
                  fontWeight={700}
                  color={colors.navy}
                  lineHeight={1.4}
                >
                  {POINTS[0].title}
                </Text>
                <Text
                  fontSize="14px"
                  fontWeight={400}
                  color={colors.navy}
                  lineHeight={1.6}
                  opacity={0.8}
                >
                  {POINTS[0].text}
                </Text>
              </Flex>
              <Flex flex={1} flexDir="column" gap={1} pl={8}>
                <Text
                  fontSize="16px"
                  fontWeight={700}
                  color={colors.navy}
                  lineHeight={1.4}
                >
                  {POINTS[1].title}
                </Text>
                <Text
                  fontSize="14px"
                  fontWeight={400}
                  color={colors.navy}
                  lineHeight={1.6}
                  opacity={0.8}
                >
                  {POINTS[1].text}
                </Text>
              </Flex>
            </Flex>

            {/* Dividers horizontais — dois pedaços que não tocam o vertical */}
            <Flex>
              <Box
                flex={1}
                h="3px"
                bg={colors.gold}
                opacity={0.5}
                borderRadius="full"
                mr={8}
              />
              <Box
                flex={1}
                h="3px"
                bg={colors.gold}
                opacity={0.5}
                borderRadius="full"
                ml={8}
              />
            </Flex>

            {/* Linha 2 */}
            <Flex py={5}>
              <Flex flex={1} flexDir="column" gap={1} pr={8}>
                <Text
                  fontSize="16px"
                  fontWeight={700}
                  color={colors.navy}
                  lineHeight={1.4}
                >
                  {POINTS[2].title}
                </Text>
                <Text
                  fontSize="14px"
                  fontWeight={400}
                  color={colors.navy}
                  lineHeight={1.6}
                  opacity={0.8}
                >
                  {POINTS[2].text}
                </Text>
              </Flex>
              <Flex flex={1} flexDir="column" gap={1} pl={8}>
                <Text
                  fontSize="16px"
                  fontWeight={700}
                  color={colors.navy}
                  lineHeight={1.4}
                >
                  {POINTS[3].title}
                </Text>
                <Text
                  fontSize="14px"
                  fontWeight={400}
                  color={colors.navy}
                  lineHeight={1.6}
                  opacity={0.8}
                >
                  {POINTS[3].text}
                </Text>
              </Flex>
            </Flex>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
}

export default NoPressureSection;
