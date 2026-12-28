import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import CTAButton from "@/components/UI/CTAButton";
import { colors, anim, fontSize, site } from "@/styles/theme";

const SP = anim.spring;

function Hero() {
  return (
    <Box bg={colors.navy} position="relative" minH={{ base: "auto", xl: "41.67vw" }}>
      {/* Imagem desktop */}
      <Box
        display={{ base: "none", xl: "block" }}
        position="absolute"
        top={0}
        right={0}
        bottom={0}
        w="55%"
        overflow="hidden"
      >
        <Image
          src="/hero.png"
          alt="Eixo Networking"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "bottom center" }}
        />
      </Box>

      <Flex minH={{ base: "auto", xl: "41.67vw" }} alignItems="stretch">
        <Flex
          flexDir="column"
          justify="center"
          gap={6}
          px={{ base: 6, xl: 16 }}
          py={{ base: 12, xl: 16 }}
          w={{ base: "full", xl: "55%" }}
        >
          {/* Título */}
          <Text
            fontSize={fontSize.sectionTitle}
            fontWeight={700}
            lineHeight={fontSize.sectionLine}
            style={{ animation: `fadeInUp 0.8s ${SP} 0.05s both` }}
          >
            <Text as="span" color={colors.white}>
              Os melhores negócios não começam com uma venda.{" "}
            </Text>
            <Text as="span" color={colors.gold}>
              Começam com confiança.
            </Text>
          </Text>

          {/* Texto */}
          <Flex
            flexDir="column"
            gap={4}
            style={{ animation: `fadeInUp 0.8s ${SP} 0.22s both` }}
          >
            <Text
              fontSize={fontSize.body}
              fontWeight={500}
              color={colors.white}
              lineHeight={1.6}
              opacity={0.95}
            >
              {"O "}
              <Text as="span" color={colors.gold}>
                Eixo
              </Text>
              {" é uma comunidade empresarial exclusiva para "}
              <Text as="span" color={colors.gold}>
                Pessoas do Bem
              </Text>
              {
                ", criada para conectar empresários, profissionais liberais e autônomos por meio do "
              }
              <Text as="span" color={colors.gold}>
                netweaving
              </Text>
              {"."}
            </Text>
            <Text
              fontSize={fontSize.body}
              fontWeight={500}
              color={colors.white}
              lineHeight={1.6}
              opacity={0.95}
            >
              {"Aqui, as conexões não nascem da pressão. "}
              <Text as="span" color={colors.gold}>
                Nascem da convivência
              </Text>
              {", da "}
              <Text as="span" color={colors.gold}>
                credibilidade
              </Text>
              {" e da "}
              <Text as="span" color={colors.gold}>
                vontade de crescer junto
              </Text>
              {"."}
            </Text>
            <Text
              fontSize={fontSize.body}
              fontWeight={500}
              color={colors.white}
              lineHeight={1.6}
              opacity={0.95}
            >
              {"No "}
              <Text as="span" color={colors.gold}>
                Eixo
              </Text>
              {", cada participante é um Elo: uma pessoa conectada a uma rede "}
              <Text as="span" color={colors.gold}>
                construída com confiança
              </Text>
              {", "}
              <Text as="span" color={colors.gold}>
                qualidade
              </Text>
              {" e "}
              <Text as="span" color={colors.gold}>
                compromisso
              </Text>
              {" com a comunidade."}
            </Text>
          </Flex>

          {/* Botões */}
          <Flex
            gap={4}
            flexWrap="wrap"
            style={{ animation: `fadeInUp 0.8s ${SP} 0.42s both` }}
          >
            <CTAButton
              href={`${site.whatsapp}&text=Ol%C3%A1!%20Quero%20fazer%20parte%20do%20Eixo!`}
              variant="gold"
              external
            >
              Quero Fazer Parte
            </CTAButton>
            <CTAButton
              href="/como-funciona"
              variant="outline"
              icon={<FaRegArrowAltCircleRight size={18} />}
            >
              Entenda como funciona
            </CTAButton>
          </Flex>
        </Flex>
      </Flex>

      {/* Imagem mobile */}
      <Box
        display={{ base: "block", xl: "none" }}
        w="full"
        h="84vw"
        position="relative"
        style={{ animation: `fadeInUp 0.9s ${SP} 0.3s both` }}
      >
        <Image
          src="/hero.png"
          alt="Eixo Networking"
          fill
          style={{ objectFit: "cover", objectPosition: "bottom center" }}
        />
      </Box>
    </Box>
  );
}

export default Hero;
