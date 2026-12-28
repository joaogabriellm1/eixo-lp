import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const STEPS = [
  {
    image: "/step-1.png",
    title: "Preencha o formulário",
    description:
      "O primeiro passo é demonstrar seu interesse em participar do Eixo pela página de contato.",
  },
  {
    image: "/step-2.png",
    title: "Converse com nossa equipe",
    description:
      "Depois do cadastro, nossa equipe entra em contato para conhecer sua trajetória, sua atuação profissional e seus objetivos.",
  },
  {
    image: "/step-3.png",
    title: "Passe pelo processo de validação",
    description:
      "Avaliamos alinhamento de valores, qualidade de entrega e compromisso com a comunidade.",
  },
  {
    image: "/step-4.png",
    title: "Visite uma Sessão",
    description:
      "Você conhece a metodologia na prática, conversa com os Elos e entende como o relacionamento acontece dentro do Eixo.",
  },
  {
    image: "/step-5.png",
    title: "Faça parte da comunidade",
    description:
      "Após aprovação, você passa a integrar oficialmente o Eixo e também participará do portal É do Bem.",
  },
];

const BADGE_SIZE = 48;
const IMAGE_H = 180;

function StepCard({
  step,
  index,
  delay,
  visible,
}: {
  step: (typeof STEPS)[0];
  index: number;
  delay: number;
  visible: boolean;
}) {
  return (
    <Box
      position="relative"
      borderRadius="16px"
      overflow="visible"
      boxShadow="0 4px 20px rgba(0,0,0,0.10)"
      flex={1}
      maxW="430px"
      display="flex"
      flexDir="column"
      alignSelf="stretch"
      style={fadeUp(visible, delay)}
    >
      {/* Imagem */}
      <Box
        position="relative"
        h={`${IMAGE_H}px`}
        borderRadius="16px 16px 0 0"
        overflow="hidden"
      >
        <Image src={step.image} alt={step.title} fill style={{ objectFit: "cover" }} />
      </Box>

      {/* Badge numérico na junção */}
      <Flex
        position="absolute"
        left="20px"
        top={`${IMAGE_H - BADGE_SIZE / 2}px`}
        w={`${BADGE_SIZE}px`}
        h={`${BADGE_SIZE}px`}
        borderRadius="full"
        bg="white"
        alignItems="center"
        justifyContent="center"
        zIndex={2}
      >
        <Text color={colors.gold} fontWeight={800} fontSize="24px" lineHeight={1}>
          {index + 1}
        </Text>
      </Flex>

      {/* Conteúdo branco */}
      <Box
        bg="white"
        borderRadius="0 0 16px 16px"
        px={5}
        pt={`${BADGE_SIZE / 2 + 12}px`}
        pb={6}
        textAlign="center"
        flex={1}
      >
        <Text
          fontWeight={700}
          fontSize="24px"
          color={colors.gold}
          mb={2}
          lineHeight={1.3}
        >
          {step.title}
        </Text>
        <Text fontSize={fontSize.body} color={colors.navy} lineHeight={1.6}>
          {step.description}
        </Text>
      </Box>
    </Box>
  );
}

function JoinSteps() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg={colors.lightBg} px={{ base: 6, xl: 16 }} py={{ base: 14, xl: 20 }}>
      {/* Linha 1 — Cabeçalho */}
      <Flex
        flexDir="column"
        gap={4}
        mb={{ base: 10, xl: 14 }}
        alignItems="center"
        textAlign="center"
      >
        <Box style={fadeUp(visible, 0)}>
          <SectionLabel>Como fazer parte do Eixo</SectionLabel>
        </Box>

        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          style={fadeUp(visible, 80)}
        >
          <Text as="span" color={colors.navy}>
            Um{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            caminho
          </Text>
          <Text as="span" color={colors.navy}>
            {" "}
            simples e{" "}
          </Text>
          <Text as="span" color={colors.gold}>
            transparente
          </Text>
          <Text as="span" color={colors.navy}>
            .
          </Text>
        </Text>

        <Text
          fontSize={fontSize.body}
          color={colors.navy}
          lineHeight={1.7}
          maxW="680px"
          style={fadeUp(visible, 160)}
        >
          Ingressar no Eixo é um processo criado para conhecer melhor cada interessado e
          garantir alinhamento com os valores da comunidade. A entrada acontece de forma
          simples, mas cuidadosa.
        </Text>
      </Flex>

      {/* Linha 2 — Cards: 2+3 no desktop, coluna no mobile */}

      {/* Mobile */}
      <Box
        display={{ base: "grid", lg: "none" }}
        gridTemplateColumns={{ base: "1fr", sm: "repeat(2, minmax(0, 1fr))" }}
        gap={6}
        alignItems="center"
        maxW={{ sm: "640px" }}
        mx={{ sm: "auto" }}
      >
        {STEPS.map((step, i) => (
          <StepCard
            key={step.title}
            step={step}
            index={i}
            delay={200 + i * 80}
            visible={visible}
          />
        ))}
      </Box>

      {/* Desktop: linha 1 com 2 cards + linha 2 com 3 cards */}
      <Flex flexDir="column" gap={6} display={{ base: "none", lg: "flex" }}>
        <Flex gap={6} justifyContent="center">
          {STEPS.slice(0, 2).map((step, i) => (
            <Box key={step.title} w="430px" flexShrink={0}>
              <StepCard step={step} index={i} delay={200 + i * 80} visible={visible} />
            </Box>
          ))}
        </Flex>
        <Flex gap={6} alignItems="stretch">
          {STEPS.slice(2).map((step, i) => (
            <StepCard
              key={step.title}
              step={step}
              index={i + 2}
              delay={360 + i * 80}
              visible={visible}
            />
          ))}
        </Flex>
      </Flex>
    </Box>
  );
}

export default JoinSteps;
