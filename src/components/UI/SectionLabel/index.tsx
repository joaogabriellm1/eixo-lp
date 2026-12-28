import { Text, type TextProps } from "@chakra-ui/react";
import { colors, fontSize } from "@/styles/theme";

function SectionLabel({ children, ...props }: { children: string } & TextProps) {
  return (
    <Text
      fontSize={fontSize.label}
      fontWeight={800}
      color={colors.gold}
      textTransform="uppercase"
      letterSpacing="wide"
      {...props}
    >
      {children}
    </Text>
  );
}

export default SectionLabel;
