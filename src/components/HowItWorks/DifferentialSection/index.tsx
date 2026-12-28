import { Box, Flex, Text } from "@chakra-ui/react";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";
import { PiSealCheck } from "react-icons/pi";
import { BsGraphUp } from "react-icons/bs";
import { HiOutlineHandThumbUp } from "react-icons/hi2";
import { RiUserSharedLine } from "react-icons/ri";

const CARDS = [
  {
    icon: RiUserSharedLine,
    title: "Relacionamento antes da venda",
    description: "As conexões são construídas antes das oportunidades comerciais.",
  },
  {
    icon: HiOutlineHandThumbUp,
    title: "Confiança antes da indicação",
    description: "Você indica porque conhece, entende e confia.",
  },
  {
    icon: BsGraphUp,
    title: "Colaboração antes da competição",
    description: "A comunidade incentiva troca, apoio e crescimento conjunto.",
  },
  {
    icon: PiSealCheck,
    title: "Qualidade antes da quantidade",
    description:
      "Mais importante do que conhecer muita gente é criar relações relevantes.",
  },
];

function DifferentialSection() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.gold} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      {/* Cabeçalho centralizado */}
      <Flex
        flexDir="column"
        alignItems="center"
        textAlign="center"
        gap={5}
        mb={{ base: 10, xl: 14 }}
      >
        <Box style={fadeUp(visible, 0)}>
          <SectionLabel color="white">O que torna o Eixo diferente</SectionLabel>
        </Box>

        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          style={fadeUp(visible, 80)}
        >
          <Text as="span" color="white">
            Uma{" "}
          </Text>
          <Text as="span" color={colors.navy}>
            forma
          </Text>
          <Text as="span" color="white">
            {" "}
            mais{" "}
          </Text>
          <Text as="span" color={colors.navy}>
            humana
          </Text>
          <br />
          <Text as="span" color="white">
            {" "}
            de criar{" "}
          </Text>
          <Text as="span" color={colors.navy}>
            oportunidades
          </Text>
          <Text as="span" color="white">
            .
          </Text>
        </Text>

        <Flex flexDir="column" gap={3} style={fadeUp(visible, 160)}>
          <Text fontSize={fontSize.body} color="white" lineHeight={1.7}>
            O Eixo se diferencia porque não coloca a venda antes do relacionamento.
          </Text>
          <Text fontSize={fontSize.body} color="white" lineHeight={1.7}>
            Aqui, ninguém participa para cumprir metas forçadas, bater números ou indicar
            por obrigação. A proposta é criar <br /> uma cultura onde as pessoas se
            conhecem de verdade.
          </Text>
          <Text fontSize={fontSize.body} color="white" lineHeight={1.7}>
            Quando existe confiança, as oportunidades acontecem de forma mais natural.
          </Text>
        </Flex>
      </Flex>

      {/* 4 cards em grid 2x2 */}
      <Box
        display="grid"
        gridTemplateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}
        gap={5}
        style={fadeUp(visible, 240)}
      >
        {CARDS.map(({ icon: Icon, title, description }) => (
          <Flex
            key={title}
            bg="white"
            borderRadius="16px"
            px={6}
            py={6}
            gap={5}
            alignItems="center"
          >
            <Box flexShrink={0}>
              <Icon size={58} color={colors.gold} />
            </Box>
            <Flex flexDir="column" gap={2}>
              <Text
                fontWeight={700}
                fontSize="18px"
                color={colors.navy}
                lineHeight="32px"
              >
                {title}
              </Text>
              <Text fontWeight={400} fontSize="18px" color={colors.navy} lineHeight={1.6}>
                {description}
              </Text>
            </Flex>
          </Flex>
        ))}
      </Box>
    </Box>
  );
}

export default DifferentialSection;
