import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeLeft, fadeRight, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";
import { FiUsers } from "react-icons/fi";
import { BsGraphUp } from "react-icons/bs";
import { IconType } from "react-icons";
import { HiOutlineHandThumbUp } from "react-icons/hi2";

const CARDS: { icon: IconType; title: string; description: string }[] = [
  {
    icon: FiUsers,
    title: "Relacionamento verdadeiro",
    description: "As conexões são construídas com convivência, presença e troca real.",
  },
  {
    icon: HiOutlineHandThumbUp,
    title: "Negócios como consequência",
    description: "As oportunidades surgem quando existe confiança entre os Elos.",
  },
  {
    icon: BsGraphUp,
    title: "CPessoas do Bem",
    description:
      "A comunidade é formada por pessoas alinhadas a valores, qualidade e compromisso.",
  },
  {
    icon: BsGraphUp,
    title: "Propósito local",
    description:
      "O crescimento dos negócios também contribui para fortalecer a comunidade.",
  },
];

function CommunitySection() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.lightBg} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      {/* Linha 1 — logo + texto */}
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 16 }}
        alignItems="center"
        mb={{ base: 12, xl: 16 }}
      >
        {/* Coluna 1 — Logo */}
        <Flex
          flex={1}
          alignItems="center"
          justifyContent="center"
          style={fadeLeft(visible, 0)}
        >
          <Image
            src="/logo-maior.png"
            alt="Eixo Networking"
            width={600}
            height={600}
            style={{ objectFit: "contain" }}
          />
        </Flex>

        {/* Coluna 2 — Texto */}
        <Flex flex={1} flexDir="column" gap={5} style={fadeRight(visible, 120)}>
          <SectionLabel>O que é o Eixo</SectionLabel>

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
              empresarial construída sobre{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              confiança
            </Text>
            <Text as="span" color={colors.navy}>
              .
            </Text>
          </Text>

          <Flex flexDir="column" gap={4}>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O Eixo é uma comunidade de relacionamento para empresários, profissionais
              liberais e autônomos que querem crescer por meio de conexões verdadeiras.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Aqui, o objetivo não é apenas trocar cartões, apresentar serviços ou buscar
              indicações rápidas.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              O objetivo é criar um ambiente onde as pessoas se conhecem melhor, entendem
              a entrega umas das outras e passam a construir relações profissionais mais
              fortes.
            </Text>
            <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.7}>
              Quando existe confiança, as oportunidades aparecem de forma mais natural.
            </Text>
          </Flex>
        </Flex>
      </Flex>

      {/* Linha 2 — 4 cards */}
      <Box
        display="grid"
        gridTemplateColumns={{ base: "1fr", xl: "repeat(2, 1fr)" }}
        gap={5}
        style={fadeUp(visible, 200)}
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
              <Icon size={78} color={colors.gold} />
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

export default CommunitySection;
