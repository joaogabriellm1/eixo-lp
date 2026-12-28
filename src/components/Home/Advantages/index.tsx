import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { FiHeart, FiFlag } from "react-icons/fi";
import { LiaCertificateSolid } from "react-icons/lia";
import { LuUserPlus } from "react-icons/lu";
import { PiUsersThree } from "react-icons/pi";
import { TbPin } from "react-icons/tb";
import { useInView, fadeUp } from "@/hooks/useInView";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize } from "@/styles/theme";

const CARDS = [
  {
    icon: FiFlag,
    title: "Netweaving em vez de networking tradicional",
    description: "Aqui, os relacionamentos vêm antes das vendas.",
  },
  {
    icon: LuUserPlus,
    title: "Pessoas antes dos negócios",
    description:
      "A conexão humana é a base para oportunidades mais fortes e duradouras.",
  },
  {
    icon: LiaCertificateSolid,
    title: "Elos validados",
    description:
      "Cada participante passa por um processo de avaliação para preservar a qualidade da comunidade.",
  },
  {
    icon: TbPin,
    title: "Sem metas obrigatórias",
    description:
      "Você participa para construir relacionamento, não para cumprir números.",
  },
  {
    icon: PiUsersThree,
    title: "Ambiente colaborativo",
    description:
      "A comunidade incentiva troca, apoio, aprendizado e crescimento conjunto.",
  },
  {
    icon: FiHeart,
    title: "Impacto social real",
    description:
      "Ao participar do Eixo, você também fortalece iniciativas que geram benefícios para a comunidade.",
  },
];

export type Partner = {
  id: number;
  name: string;
  url: string;
  logoFilename: string;
};

type Props = { partners: Partner[] };

function Advantages({ partners }: Props) {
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
        alignItems="center"
        textAlign="center"
        gap={3}
        mb={{ base: 10, xl: 14 }}
      >
        <SectionLabel mb={-2} style={fadeUp(visible, 0)}>
          Vantagens
        </SectionLabel>
        <Text
          fontSize={fontSize.sectionTitle}
          fontWeight={700}
          lineHeight={fontSize.sectionLine}
          color={colors.navy}
          style={fadeUp(visible, 80)}
        >
          O que torna o{" "}
          <Text as="span" color={colors.gold}>
            Eixo
          </Text>{" "}
          diferente?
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
            style={fadeUp(visible, 160 + i * 80)}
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

      {partners.length > 0 && (
        <>
          <Text
            mt={{ base: 10, xl: 14 }}
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
            color={colors.navy}
            textAlign="center"
            style={fadeUp(visible, 160 + CARDS.length * 80)}
          >
            Empresas parceiras:
          </Text>

          <Flex mt={10} gap={6} flexWrap="wrap" justifyContent="center">
            {partners.map((p, i) => (
              <Link
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="logo-card" style={fadeUp(visible, 160 + CARDS.length * 80 + 80 + i * 60)}>
                  <Flex
                    bg="white"
                    borderRadius="20px"
                    boxShadow="0 4px 14px rgba(0,0,0,0.12)"
                    maxW="250px"
                    maxH="130px"
                    w={{ base: "160px", sm: "200px" }}
                    h="100px"
                    alignItems="center"
                    justifyContent="center"
                    px={4}
                  >
                    <Box position="relative" w="80%" h="70px">
                      <Image
                        src={`/api/logos/${p.logoFilename}`}
                        alt={p.name}
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </Box>
                  </Flex>
                </div>
              </Link>
            ))}
          </Flex>
        </>
      )}
    </Box>
  );
}

export default Advantages;
