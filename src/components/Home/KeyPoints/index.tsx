import { Box, Flex, Text } from "@chakra-ui/react";
import { FiHeart } from "react-icons/fi";
import { IconType } from "react-icons";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { PiUsersThree } from "react-icons/pi";
import { MdOutlineCheckCircleOutline } from "react-icons/md";

const POINTS: { icon: IconType; text: string }[] = [
  { icon: PiUsersThree, text: "Relacionamento verdadeiro" },
  { icon: MdOutlineCheckCircleOutline, text: "Sem metas obrigatórias de indicação" },
  { icon: IoShieldCheckmarkOutline, text: "Pessoas e empresas validadas" },
  { icon: FiHeart, text: "Propósito local e impacto na comunidade" },
];

function KeyPoints() {
  return (
    <Box bg="#F8F8F8" px={{ base: 6, xl: 16 }} py={10} position="relative" zIndex={1}>
      <Box
        display="grid"
        gridTemplateColumns={{ base: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }}
        gap={{ base: 6, xl: 8 }}
      >
        {POINTS.map(({ icon: Icon, text }) => (
          <Flex
            key={text}
            flexDir="column"
            alignItems="center"
            textAlign="center"
            gap={3}
          >
            <Icon size={34} color="#AD9160" />
            <Text
              fontSize="18px"
              fontWeight={400}
              color="#2A3F5F"
              lineHeight={1.6}
              maxW="235px"
            >
              {text}
            </Text>
          </Flex>
        ))}
      </Box>
    </Box>
  );
}

export default KeyPoints;
