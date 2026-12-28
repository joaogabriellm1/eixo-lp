import { Box, Flex, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useInView, fadeUp, fadeLeft, fadeRight } from "@/hooks/useInView";

const FAQ_ITEMS = [
  {
    question: "O que é o Eixo?",
    answer:
      "O Eixo é uma comunidade empresarial baseada em netweaving, uma metodologia focada na construção de relacionamentos verdadeiros entre Pessoas do Bem.",
  },
  {
    question: "Quem pode participar?",
    answer:
      "Empresários, profissionais liberais e autônomos alinhados aos valores do Eixo ou interessados em se aproximar de instituições que fazem o bem para a comunidade.",
  },
  {
    question: "Preciso indicar negócios para participar?",
    answer:
      "Não. A participação não é baseada em metas obrigatórias ou indicações forçadas. No Eixo, as oportunidades surgem como consequência da confiança.",
  },
  {
    question: "Existe exclusividade por segmento?",
    answer:
      "Cada Sessão pode definir suas próprias regras sobre especialidades e segmentos participantes",
  },
  {
    question: "Como funciona o processo de entrada?",
    answer:
      "Todos os interessados passam por uma avaliação para garantir alinhamento com os valores e a proposta da comunidade.",
  },
  {
    question: "O que é o portal É do Bem?",
    answer:
      "É o portal público que conecta a comunidade a empresas, profissionais e empreendedores validados pelo Eixo.",
  },
  {
    question: "O Eixo é só para gerar negócios?",
    answer:
      "Não. O Eixo fortalece negócios, mas também valoriza relacionamento, colaboração e impacto positivo na comunidade.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Box
      bg="white"
      borderRadius="lg"
      overflow="hidden"
      boxShadow="sm"
      cursor="pointer"
      onClick={() => setOpen((prev) => !prev)}
    >
      <Flex alignItems="center" justifyContent="space-between" px={6} py={5} gap={4}>
        <Text fontWeight={600} fontSize={{ base: "sm", xl: "md" }} color="#2A3F5F">
          {question}
        </Text>
        <Box
          flexShrink={0}
          w="28px"
          h="28px"
          borderRadius="full"
          bg="#AD9160"
          color="white"
          display="flex"
          alignItems="center"
          justifyContent="center"
          fontSize="20px"
          fontWeight={300}
          lineHeight={1}
        >
          {open ? "−" : "+"}
        </Box>
      </Flex>
      {open && (
        <Box px={6} pb={5}>
          <Box h="1px" bg="#ECECEC" mb={4} />
          <Text
            fontSize={{ base: "sm", xl: "md" }}
            color="#555"
            lineHeight={1.5}
            fontWeight={400}
          >
            {answer}
          </Text>
        </Box>
      )}
    </Box>
  );
}

function FAQ() {
  const { ref, visible } = useInView();

  const even = FAQ_ITEMS.slice(0, -1).filter((_, i) => i % 2 === 0);
  const odd = FAQ_ITEMS.slice(0, -1).filter((_, i) => i % 2 !== 0);
  const last = FAQ_ITEMS[FAQ_ITEMS.length - 1];

  return (
    <Box ref={ref} bg="#ECECEC" px={{ base: 6, xl: 16 }} py={{ base: 6, xl: 16 }}>
      <Text
        textAlign="center"
        fontSize={{ base: "24px", xl: "36px" }}
        fontWeight={700}
        color="#2A3F5F"
        mb={10}
        style={fadeUp(visible, 0)}
      >
        Perguntas Frequentes
      </Text>

      <Flex flexDir="column" gap={4} maxW="1000px" mx="auto">
        <Flex flexDir={{ base: "column", lg: "row" }} gap={4} alignItems="flex-start">
          <Flex flexDir="column" gap={4} flex={1} style={fadeLeft(visible, 80)}>
            {even.map(({ question, answer }) => (
              <FAQItem key={question} question={question} answer={answer} />
            ))}
          </Flex>
          <Flex flexDir="column" gap={4} flex={1} style={fadeRight(visible, 160)}>
            {odd.map(({ question, answer }) => (
              <FAQItem key={question} question={question} answer={answer} />
            ))}
          </Flex>
        </Flex>

        <Box
          maxW={{ base: "full", lg: "49%" }}
          mx="auto"
          w="full"
          style={fadeUp(visible, 240)}
        >
          <FAQItem question={last.question} answer={last.answer} />
        </Box>
      </Flex>
    </Box>
  );
}

export default FAQ;
