import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { FaRegSquareCheck } from "react-icons/fa6";
import { useInView, fadeLeft, fadeRight, fadeUp } from "@/hooks/useInView";

const BENEFITS = [
  "Mais visibilidade para seu negócio",
  "Fortalecimento da sua credibilidade",
  "Presença em uma rede confiável",
  "Novas oportunidades de relacionamento",
  "Maior conexão com a comunidade",
];

function Portal() {
  const { ref, visible } = useInView();

  return (
    <Flex
      ref={ref}
      flexDir={{ base: "column", xl: "row" }}
      flexWrap={{ base: "nowrap", xl: "wrap" }}
      alignItems="stretch"
      bg="#2A3F5F"
    >
      {/* 1 — Texto: entra da esquerda */}
      <Box
        order={{ base: 1, xl: 1 }}
        w={{ base: "full", xl: "50%" }}
        pl={{ base: 6, xl: 16 }}
        pr={{ base: 6, xl: 10 }}
        py={{ base: 10, xl: 16 }}
        display="flex"
        flexDir="column"
        justifyContent="center"
        minH={{ base: "auto", xl: "520px" }}
        style={fadeLeft(visible, 0)}
      >
        <Text
          fontSize={{ base: "16px", xl: "18px" }}
          fontWeight={800}
          color="#AD9160"
          textTransform="uppercase"
          letterSpacing="wide"
          mb={4}
        >
          É do Bem
        </Text>

        <Text
          fontSize={{ base: "32px", xl: "48px" }}
          fontWeight={700}
          lineHeight={{ base: "38px", xl: "53px" }}
          mb={6}
        >
          <Text as="span" color="white">
            Mais{" "}
          </Text>
          <Text as="span" color="#AD9160">
            visibilidade
          </Text>
          <Text as="span" color="white">
            {" "}
            para quem gera{" "}
          </Text>
          <Text as="span" color="#AD9160">
            confiança
          </Text>
          <Text as="span" color="white">
            .
          </Text>
        </Text>

        <Text
          fontSize={{ base: "15px", xl: "18px" }}
          fontWeight={400}
          color="white"
          lineHeight={1.6}
          mb={6}
          opacity={0.9}
        >
          O É do Bem é o portal público que conecta a comunidade a empresas, profissionais
          e empreendedores validados pelo Eixo.
          <br />
          <br />
          Mais do que um diretório de contatos, ele reúne Pessoas do Bem reconhecidas por
          sua credibilidade, compromisso e relacionamento com a comunidade.
          <br />
          <br />O Eixo conecta, valida e fortalece os Elos. O É do Bem amplia a
          visibilidade desses Elos para o público.
        </Text>

        <Text fontSize={{ base: "15px", xl: "18px" }} color="white" lineHeight={1.6}>
          <Text as="span" fontWeight={700}>
            Quem pode participar?
          </Text>
          <br />
          <Text as="span" fontWeight={400}>
            Empresas, profissionais liberais e empreendedores aprovados no processo de
            validação do Eixo.
          </Text>
        </Text>
      </Box>

      {/* 2 — Imagem: entra da direita */}
      <Box
        order={{ base: 3, xl: 2 }}
        w={{ base: "full", xl: "50%" }}
        position="relative"
        minH={{ base: "380px", xl: "640px" }}
        style={fadeRight(visible, 150)}
      >
        <Image
          src="/notbook-celular.png"
          alt="Notebook e celular com o portal É do Bem"
          fill
          style={{ objectFit: "contain", objectPosition: "left bottom" }}
        />
      </Box>

      {/* 3 — Benefits bar: sobe do fundo */}
      <Box
        order={{ base: 2, xl: 3 }}
        w="full"
        px={{ base: 6, xl: 16 }}
        pt={{ base: 8, xl: 10 }}
        pb={{ base: 10, xl: 14 }}
        style={fadeUp(visible, 250)}
      >
        <Text fontWeight={700} fontSize="18px" lineHeight="22px" color="#AD9160" mb={6}>
          Benefícios:
        </Text>

        <Box
          bg="#AD9160"
          borderRadius="xl"
          px={{ base: 6, xl: 10 }}
          py={{ base: 6, xl: 8 }}
        >
          <Flex
            flexDir={{ base: "column", lg: "row" }}
            gap={{ base: 5, lg: 0 }}
            justifyContent={{ base: "center", lg: "space-between" }}
          >
            {BENEFITS.map((label, i) => (
              <Flex
                key={label}
                flexDir="column"
                alignItems="center"
                textAlign="center"
                w={{ base: "full", lg: "20%" }}
                gap={3}
                style={fadeUp(visible, 330 + i * 70)}
              >
                <FaRegSquareCheck size={32} color="#2A3F5F" style={{ flexShrink: 0 }} />
                <Text
                  color="white"
                  fontWeight={400}
                  fontSize="15px"
                  lineHeight="22px"
                  textAlign="center"
                  maxW="210px"
                >
                  {label}
                </Text>
              </Flex>
            ))}
          </Flex>
        </Box>
      </Box>
    </Flex>
  );
}

export default Portal;
