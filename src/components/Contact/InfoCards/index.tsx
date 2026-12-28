import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { useInView, fadeUp } from "@/hooks/useInView";
import { colors, fontSize } from "@/styles/theme";
import { HiOutlineTicket } from "react-icons/hi";
import { IoEyeOutline } from "react-icons/io5";

const CARDS = [
  {
    type: "icon" as const,
    icon: IoEyeOutline,
    title: "Visite uma Sessão",
    description:
      "Conheça a experiência do Eixo na prática e entenda como os relacionamentos são construídos.",
  },
  {
    type: "icon" as const,
    icon: HiOutlineTicket,
    title: "Entenda o processo de entrada",
    description:
      "Converse com nossa equipe e veja quais são os próximos passos para fazer parte da comunidade.",
  },
  {
    type: "image" as const,
    title: "Conheça o É do Bem",
    description:
      "Entenda como o portal amplia a visibilidade de empresas e profissionais validados pelo Eixo.",
  },
];

function InfoCards() {
  const { ref, visible } = useInView();

  return (
    <Box ref={ref} bg="white" px={{ base: 6, xl: 16 }} py={{ base: 10, xl: 16 }}>
      <Box
        display="grid"
        gridTemplateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
        gap={6}
      >
        {CARDS.map(({ type, title, description, ...rest }, i) => (
          <Box
            key={title}
            bg="white"
            borderRadius="20px"
            boxShadow="0 8px 32px rgba(0,0,0,0.18)"
            overflow="hidden"
            display="flex"
            flexDir="column"
            alignItems="center"
            textAlign="center"
            style={fadeUp(visible, i * 100)}
          >
            {/* Ícone ou imagem no topo */}
            {type === "image" ? (
              <Flex alignItems="center" justifyContent="center" pt="32px" pb="8px">
                <Box position="relative" w="250px" h="100px" flexShrink={0}>
                  <Image
                    src="/logo-edobem.png"
                    alt={title}
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>
              </Flex>
            ) : (
              <Flex alignItems="center" justifyContent="center" pt="32px" pb="8px">
                {"icon" in rest && rest.icon && (
                  <rest.icon size={100} color={colors.gold} />
                )}
              </Flex>
            )}

            {/* Título e texto */}
            <Flex flexDir="column" gap={2} px="24px" py="20px" flex={1}>
              <Text
                fontWeight={700}
                fontSize={fontSize.body}
                color={colors.navy}
                lineHeight="22px"
              >
                {title}
              </Text>
              <Text
                fontWeight={400}
                fontSize={fontSize.body}
                color={colors.navy}
                lineHeight={1.5}
                maxW="270px"
              >
                {description}
              </Text>
            </Flex>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default InfoCards;
