import { Box, Flex } from "@chakra-ui/react";
import Link from "next/link";
import { colors } from "@/styles/theme";

type Variant = "gold" | "navy" | "outline";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: React.ReactNode;
  external?: boolean;
  rounded?: boolean;
  fullWidth?: boolean;
}

const BG: Record<Variant, string> = {
  gold: colors.gold,
  navy: colors.navy,
  outline: "transparent",
};

function CTAButton({
  href,
  children,
  variant = "navy",
  icon,
  external = false,
  rounded = false,
  fullWidth = false,
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <Flex
        display={fullWidth ? "flex" : "inline-flex"}
        alignItems="center"
        justifyContent="center"
        gap={icon ? 3 : 0}
        bg={BG[variant]}
        color="white"
        border={variant === "outline" ? "2px solid white" : undefined}
        px={7}
        py={4}
        borderRadius={rounded ? "full" : "10px"}
        fontWeight={600}
        fontSize="md"
        cursor="pointer"
        transition="opacity 0.2s"
        _hover={{ opacity: variant === "outline" ? 0.75 : 0.85 }}
        whiteSpace="nowrap"
        w={fullWidth ? "full" : "auto"}
      >
        {children}
        {icon && (
          <Box as="span" display="inline-flex" alignItems="center">
            {icon}
          </Box>
        )}
      </Flex>
    </Link>
  );
}

export default CTAButton;
