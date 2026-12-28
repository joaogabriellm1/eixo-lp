import { Box, Flex, Text } from "@chakra-ui/react";
import { BsGraphUp } from "react-icons/bs";
import { FiHeart, FiEye } from "react-icons/fi";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { PiUsersThree } from "react-icons/pi";
import { TbUserCheck } from "react-icons/tb";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const CARDS = [
  {
    icon: IoShieldCheckmarkOutline,
    title: "Gere negócios naturalmente",
    description:
      "Quando existe confiança, as indicações e oportunidades surgem com mais consistência.",
  },
  {
    icon: TbUserCheck,
    title: "Construa conexões verdadeiras",
    description: "Aqui você não coleciona contatos. Você cria relações que duram anos.",
  },
  {
    icon: FiEye,
    title: "Faça parte de uma comunidade",
    description:
      "Os Elos passam por um processo de avaliação para preservar a qualidade, o compromisso e a confiança da comunidade.",
  },
  {
    icon: PiUsersThree,
    title: "Amplie sua rede de influência",
    description:
      "Conecte-se com empresários, profissionais liberais e autônomos que compartilham valores semelhantes aos seus.",
  },
  {
    icon: BsGraphUp,
    title: "Cresça sem pressão",
    description:
      "Sem metas forçadas, sem cobranças excessivas e sem obrigação de indicar apenas para cumprir número.",
  },
  {
    icon: FiHeart,
    title: "Gere impacto na comunidade",
    description:
      "Parte da receita contribui para fortalecer projetos sociais realizados por instituições parceiras.",
  },
];

function Benefits() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      bg={colors.offWhite}
      px={{ base: 6, xl: 16 }}
      py={{ base: 10, xl: 16 }}
    >
      <Flex
        flexDir="column"
        gap={3}
        mb={{ base: 10, xl: 14 }}
        alignItems="center"
        textAlign="center"
      >
        <SectionLabel style={fadeUp(visible, 0)}>Benefícios</SectionLabel>

        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          style={fadeUp(visible, 80)}
        >
          <Text as="span" color={colors.gold}>
            Por que
          </Text>
          <Text as="span" color={colors.navy}>
            {" "}
            fazer parte do{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            Eixo
          </Text>
          <Text as="span" color={colors.navy}>
            ?
          </Text>
        </Text>

        <Text
          fontSize={fontSize.body}
          fontWeight={400}
          color={colors.navy}
          lineHeight={1.6}
          maxW="800px"
          style={fadeUp(visible, 160)}
        >
          Fazer parte do Eixo é estar em uma comunidade onde relacionamento vem antes da
          venda, confiança vem antes da indicação e o crescimento acontece de forma mais
          natural.
        </Text>
      </Flex>

      <Box
        display="grid"
        gridTemplateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          xl: "repeat(3, 1fr)",
        }}
        gap={6}
      >
        {CARDS.map(({ icon: Icon, title, description }, i) => (
          <Box
            key={title}
            bg={colors.offWhite}
            borderRadius="20px"
            boxShadow="0 4px 14px rgba(0,0,0,0.18)"
            px="21px"
            py="35px"
            display="flex"
            flexDir="column"
            justifyContent="center"
            alignItems="center"
            gap={3}
            style={fadeUp(visible, 260 + i * 80)}
          >
            <Icon size={76} color={colors.gold} />
            <Text
              fontWeight={700}
              fontSize={fontSize.body}
              color={colors.navy}
              lineHeight="22px"
              textAlign="center"
              maxW="260px"
            >
              {title}
            </Text>
            <Text
              fontWeight={400}
              fontSize={fontSize.body}
              color={colors.navy}
              lineHeight={1.5}
              textAlign="center"
              maxW="363px"
            >
              {description}
            </Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Benefits;
