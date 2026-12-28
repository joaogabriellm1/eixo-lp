import { Box, Flex, Text } from "@chakra-ui/react";
import { FiHeart } from "react-icons/fi";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { PiUsersThree } from "react-icons/pi";
import { MdOutlineCheckCircleOutline } from "react-icons/md";
import { IconType } from "react-icons";
import { colors, anim, fontSize } from "@/styles/theme";

const SP = anim.spring;

const POINTS: { icon: IconType; text: string }[] = [
  { icon: PiUsersThree, text: "Relacionamento verdadeiro" },
  {
    icon: MdOutlineCheckCircleOutline,
    text: "Sem metas obrigatórias de indicação",
  },
  { icon: IoShieldCheckmarkOutline, text: "Pessoas e empresas validadas" },
  { icon: FiHeart, text: "Propósito local e impacto na comunidade" },
];

function AboutHero() {
  return (
    <Box bg={colors.navy} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      {/* Texto */}
      <Flex
        flexDir="column"
        gap={6}
        maxW={{ base: "860px", xl: "none" }}
        mx="auto"
        textAlign="center"
        alignItems="center"
        style={{ animation: `fadeInUp 0.8s ${SP} 0.05s both` }}
      >
        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          whiteSpace={{ base: "normal", xl: "nowrap" }}
        >
          <Text as="span" color="white">
            Mais que{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            networking
          </Text>
          <Text as="span" color="white">
            . Uma <br /> comunidade de{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            Pessoas do Bem
          </Text>
          <Text as="span" color="white">
            .
          </Text>
        </Text>

        <Flex flexDir="column">
          <Text fontSize={fontSize.body} color="white" lineHeight={1.7} opacity={0.92}>
            O Eixo nasceu para conectar empresários, profissionais liberais e autônomos
            que acreditam que bons negócios começam com confiança.
          </Text>
          <Text fontSize={fontSize.body} color="white" lineHeight={1.7} opacity={0.92}>
            Somos uma comunidade baseada em netweaving, relacionamento verdadeiro e
            propósito local. Aqui, antes de aproximar empresas, aproximamos pessoas.
          </Text>
          <Text fontSize={fontSize.body} lineHeight={1.7} mt={4}>
            <Text as="span" color={colors.gold} fontWeight={600}>
              Cada participante é um Elo:{" "}
            </Text>
            <Text as="span" color="white" opacity={0.92}>
              alguém que fortalece a corrente da comunidade com presença, compromisso,
              qualidade e vontade real de contribuir.
            </Text>
          </Text>
        </Flex>
      </Flex>

      {/* Keypoints com dividers */}
      <Box
        mt={{ base: 12, xl: 16 }}
        style={{ animation: `fadeInUp 0.8s ${SP} 0.25s both` }}
      >
        {/* Desktop — linha com dividers */}
        <Flex display={{ base: "none", lg: "flex" }} alignItems="center">
          {POINTS.map(({ icon: Icon, text }, i) => (
            <Flex key={text} alignItems="center" flex={1}>
              <Flex
                flexDir="column"
                alignItems="center"
                textAlign="center"
                gap={3}
                flex={1}
                px={4}
              >
                <Icon size={46} color={colors.gold} />
                <Text
                  fontSize="18px"
                  fontWeight={400}
                  color="white"
                  lineHeight={1.6}
                  opacity={0.9}
                >
                  {text}
                </Text>
              </Flex>
              {i < POINTS.length - 1 && (
                <Box w="3px" h="80px" bg={colors.gold} flexShrink={0} />
              )}
            </Flex>
          ))}
        </Flex>

        {/* Mobile — grid 2x2 com dividers horizontais */}
        <Box display={{ base: "grid", lg: "none" }} gridTemplateColumns="1fr 1fr" gap={0}>
          {POINTS.map(({ icon: Icon, text }, i) => (
            <Flex
              key={text}
              flexDir="column"
              alignItems="center"
              textAlign="center"
              gap={3}
              p={5}
              borderRight={i % 2 === 0 ? `3px solid ${colors.gold}` : undefined}
              borderBottom={i < 2 ? `3px solid ${colors.gold}` : undefined}
            >
              <Icon size={36} color={colors.gold} />
              <Text
                fontSize="14px"
                fontWeight={400}
                color="white"
                lineHeight={1.6}
                opacity={0.9}
              >
                {text}
              </Text>
            </Flex>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default AboutHero;
