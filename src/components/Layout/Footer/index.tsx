import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { TbHomeSpark } from "react-icons/tb";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/como-funciona", label: "Como Funciona" },
  { href: "/sobre", label: "Sobre o Eixo" },
  { href: "/contato", label: "Contato" },
  { href: "https://portaldalgpd.com.br/eixo/", label: "LGPD", external: true },
];

const CONTACT_ITEMS = [
  {
    ariaLabel: "WhatsApp: (34) 99207-3132",
    href: "https://api.whatsapp.com/send?phone=5534992073132&text=Ol%C3%A1!%20Estava%20no%20site%20do%20Eixo%20e%20quero%20mais%20informa%C3%A7%C3%B5es.",
    icon: FaWhatsapp,
    label: "(34) 99207-3132",
  },
  {
    ariaLabel: "E-mail: comercial@eixonetworking.com.br",
    href: "mailto:comercial@eixonetworking.com.br?subject=Contato%20pelo%20site&body=Olá%2C%20gostaria%20de%20mais%20informações.",
    icon: FiMail,
    label: "comercial@eixonetworking.com.br",
  },
  {
    ariaLabel: "Instagram: @eixonetworking",
    href: "https://www.instagram.com/eixonetworking",
    icon: FaInstagram,
    label: "@eixonetworking",
  },
  {
    ariaLabel: "Ver endereço no Google Maps",
    href: "https://maps.app.goo.gl/4UVqyXbx9nCURckQ7",
    icon: TbHomeSpark,
    label: "Rua Rafael Marino Neto, 180 — Jardim Karaíba, Uberlândia - MG",
    wrap: true,
  },
];

function ColTitle({ children }: { children: string }) {
  return (
    <Text
      color="#FFFFFF"
      fontWeight={700}
      fontSize="sm"
      mb={4}
      letterSpacing="wide"
      textTransform="uppercase"
    >
      {children}
    </Text>
  );
}

function Footer() {
  return (
    <Box as="footer" bg="#2A3F5F" px={{ base: 6, xl: 16 }} py={10}>
      <Flex
        flexDir={{ base: "column", xl: "row" }}
        gap={{ base: 10, xl: 8 }}
        justifyContent="space-between"
        alignItems={{ base: "center", xl: "flex-start" }}
      >
        {/* Coluna 1 — Logo + descrição */}
        <Flex
          flexDir="column"
          maxW={{ base: "full", xl: "220px" }}
          gap={4}
          alignItems={{ base: "center", xl: "flex-start" }}
        >
          <Link href="/">
            <Image
              src="/logo-branca.png"
              alt="Eixo Networking"
              width={160}
              height={50}
              style={{ objectFit: "contain" }}
            />
          </Link>
          <Text
            color="white"
            fontSize="sm"
            lineHeight={1.5}
            opacity={0.85}
            textAlign={{ base: "center", xl: "left" }}
          >
            Uma comunidade empresarial baseada em Netweaving, conectando pessoas,
            fortalecendo relacionamentos e criando oportunidades de forma autêntica.
          </Text>
        </Flex>

        {/* Coluna 2 — Navegação */}
        <Flex flexDir="column" alignItems={{ base: "center", xl: "flex-start" }}>
          <ColTitle>Navegação</ColTitle>
          <Flex
            as="ul"
            flexDir="column"
            listStyleType="none"
            gap={3}
            alignItems={{ base: "center", xl: "flex-start" }}
          >
            {NAV_ITEMS.map(({ href, label, external }) => (
              <Box as="li" key={href}>
                <Link
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Text
                    color="white"
                    fontSize="sm"
                    fontWeight={500}
                    opacity={0.85}
                    _hover={{ opacity: 1, color: "#AD9160" }}
                  >
                    {label}
                  </Text>
                </Link>
              </Box>
            ))}
          </Flex>
        </Flex>

        {/* Coluna 3 — Fale Conosco */}
        <Flex flexDir="column" alignItems={{ base: "center", xl: "flex-start" }}>
          <ColTitle>Fale Conosco</ColTitle>
          <Flex
            as="address"
            flexDir="column"
            fontStyle="normal"
            gap={4}
            alignItems={{ base: "center", xl: "flex-start" }}
          >
            {CONTACT_ITEMS.map(({ ariaLabel, href, icon: Icon, label, wrap }) => (
              <Link
                key={href}
                aria-label={ariaLabel}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Flex
                  alignItems="flex-start"
                  justifyContent={{ base: "center", xl: "flex-start" }}
                  gap={2}
                >
                  <Box mt="2px" flexShrink={0}>
                    <Icon size={15} color="#AD9160" />
                  </Box>
                  <Text
                    color="white"
                    fontSize="sm"
                    opacity={0.85}
                    maxW="280px"
                    lineHeight={1.5}
                    whiteSpace={wrap ? "normal" : "nowrap"}
                    textAlign={{ base: "center", xl: "left" }}
                  >
                    {label}
                  </Text>
                </Flex>
              </Link>
            ))}
          </Flex>
        </Flex>

        {/* Coluna 4 — Mapa */}
        <Box flexShrink={0} w={{ base: "full", xl: "300px" }}>
          <Box borderRadius="md" overflow="hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7547.372140638134!2d-48.2720226!3d-18.9452847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a445d7b1d22873%3A0x2a0e14f28e08a3d3!2sMarco%20Barbearia%20Container%20Village%20-%20Visagismo!5e0!3m2!1spt-BR!2sus!4v1784218988858!5m2!1spt-BR!2sus"
              width="100%"
              height="200"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </Box>
        </Box>
      </Flex>

      {/* Rodapé inferior */}
      <Box h="1px" bg="#AD9160" opacity={0.4} mt={8} mb={4} />
      <Flex
        justifyContent="space-between"
        flexDir={{ base: "column", sm: "row" }}
        gap={2}
        alignItems={{ base: "center", sm: "flex-start" }}
      >
        <Text
          color="white"
          fontSize="xs"
          opacity={0.7}
          textAlign={{ base: "center", sm: "left" }}
        >
          © 2026 Eixo Networking. Todos os direitos reservados.
        </Text>
        <Text
          color="white"
          fontSize="xs"
          opacity={0.7}
          textAlign={{ base: "center", sm: "right" }}
        >
          Criado e disponibilizado pelo Eixo.
        </Text>
      </Flex>
    </Box>
  );
}

export default Footer;
