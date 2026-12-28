import { Box, Flex, Text } from "@chakra-ui/react";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { useInView, fadeLeft, fadeRight } from "@/hooks/useInView";
import CTAButton from "@/components/UI/CTAButton";
import { colors, fontSize } from "@/styles/theme";

function CTASection() {
  const { ref, visible } = useInView();

  return (
    <Box
      ref={ref}
      bg="white"
      px={{ base: 6, xl: 16 }}
      py={{ base: 6, xl: 12 }}
      overflow="hidden"
    >
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        alignItems="center"
        justifyContent="space-between"
        gap={{ base: 8, xl: 12 }}
      >
        <Flex
          flexDir="column"
          gap={3}
          maxW={{ base: "full", xl: "60%" }}
          alignItems={{ base: "center", xl: "flex-start" }}
          style={fadeLeft(visible, 0)}
        >
          <Text
            color={colors.navy}
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
            textAlign={{ base: "center", xl: "left" }}
          >
            Quer{" "}
            <Text as="span" color={colors.gold}>
              conhecer o Eixo
            </Text>{" "}
            de perto?
          </Text>
          <Text
            color={colors.navy}
            fontSize={{ base: "15px", xl: fontSize.body }}
            fontWeight={400}
            lineHeight={1.5}
            opacity={0.85}
            textAlign={{ base: "center", xl: "left" }}
          >
            Preencha o formulário na página de contato ou fale com nossa equipe pelo
            WhatsApp. Vamos entender seu perfil, tirar suas dúvidas e apresentar o melhor
            caminho para você conhecer uma Sessão do Eixo.
          </Text>
        </Flex>

        <Box flexShrink={0} style={fadeRight(visible, 150)}>
          <CTAButton
            href="/contato"
            variant="navy"
            icon={<FaRegArrowAltCircleRight size={18} />}
          >
            Falar com a Equipe
          </CTAButton>
        </Box>
      </Flex>
    </Box>
  );
}

export default CTASection;
