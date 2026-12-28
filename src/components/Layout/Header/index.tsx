import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { RiCloseLine, RiMenuLine } from "react-icons/ri";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Como Funciona", href: "/como-funciona" },
  { label: "Sobre o Eixo", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

function NavLink({
  label,
  href,
  isActive,
  onClick,
  fontSize = { base: "sm", xl: "lg" },
}: {
  label: string;
  href: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent) => void;
  fontSize?: object | string;
}) {
  return (
    <Link href={href} onClick={onClick} aria-current={isActive ? "page" : undefined}>
      <Box position="relative" display="inline-block" pb="3px" cursor="pointer">
        <Text fontSize={fontSize} fontWeight={600} color="#2A3F5F">
          {label}
        </Text>
        {isActive && (
          <Box
            position="absolute"
            bottom={0}
            left={0}
            width="50%"
            height="3px"
            bg="#AD9160"
          />
        )}
      </Box>
    </Link>
  );
}

function Header() {
  const { pathname } = useRouter();

  const [clickedLink, setClickedLink] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const activeLink =
    pathname === "/contato"
      ? "Contato"
      : pathname === "/como-funciona"
        ? "Como Funciona"
        : pathname === "/sobre"
          ? "Sobre o Eixo"
          : clickedLink || "Início";

  const handleNavClick = (e: React.MouseEvent, label: string, href: string) => {
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setClickedLink(label);
    setIsOpen(false);
  };

  return (
    <Box position="relative">
      {/* Barra principal */}
      <Flex
        alignItems="center"
        justifyContent="space-between"
        py={{ base: 3, sm: 4 }}
        px={{ base: 6, xl: 16 }}
        bg="#FFFFFF"
      >
        <Link href="/" onClick={() => setClickedLink("Início")}>
          <Image
            src="/logom.png"
            alt="Eixo Networking"
            width={180}
            height={55}
            style={{ objectFit: "contain" }}
            priority
          />
        </Link>

        {/* Nav desktop */}
        <Flex columnGap={{ base: 8, xl: 16 }} display={{ base: "none", sm: "flex" }}>
          {NAV_ITEMS.map(({ label, href }) => (
            <NavLink
              key={label}
              label={label}
              href={href}
              isActive={activeLink === label}
              onClick={(e) => handleNavClick(e, label, href)}
            />
          ))}
        </Flex>

        {/* Botão hamburguer — só mobile */}
        <Box
          display={{ base: "flex", sm: "none" }}
          alignItems="center"
          cursor="pointer"
          color="#2A3F5F"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <RiCloseLine size={28} /> : <RiMenuLine size={28} />}
        </Box>
      </Flex>

      {/* Menu mobile dropdown */}
      {isOpen && (
        <Box
          display={{ base: "flex", sm: "none" }}
          flexDir="column"
          position="absolute"
          top="100%"
          left={0}
          right={0}
          bg="#FFFFFF"
          boxShadow="md"
          zIndex={100}
          py={4}
          px={6}
          gap={6}
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <Box key={label} borderBottom="1px solid" borderColor="gray.100" pb={4}>
              <NavLink
                label={label}
                href={href}
                isActive={activeLink === label}
                onClick={(e) => handleNavClick(e, label, href)}
                fontSize="lg"
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default Header;
