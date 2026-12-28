import { useState } from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import { FaWhatsapp } from "react-icons/fa";
import SectionLabel from "@/components/UI/SectionLabel";
import { colors, fontSize, site } from "@/styles/theme";

const TOPICS = [
  "Quero visitar uma Sessão",
  "Quero entender como funciona o Eixo",
  "Quero saber mais sobre o É do Bem",
  "Tenho interesse em fazer parte",
  "Outros assuntos",
];

const labelStyle: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 500,
  color: colors.navy,
  letterSpacing: "0.05em",
  fontFamily: "inherit",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "white",
  border: `1.5px solid #D8D8D8`,
  borderRadius: "10px",
  padding: "13px 16px",
  fontSize: "16px",
  color: colors.navy,
  outline: "none",
  fontFamily: "inherit",
  transition: "border-color 0.2s",
};

function ContactForm() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [topics, setTopics] = useState<string[]>([]);
  const [mensagem, setMensagem] = useState("");

  const toggleTopic = (topic: string) => {
    setTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topics.length === 0) {
      alert("Selecione pelo menos um assunto.");
      return;
    }
    const lines = [
      `Olá! Me chamo ${nome}.`,
      telefone && `Telefone: ${telefone}`,
      email && `E-mail: ${email}`,
      topics.length && `Assunto: ${topics.join(", ")}`,
      mensagem && `Mensagem: ${mensagem}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${site.whatsapp}&text=${encodeURIComponent(lines)}`, "_blank");
  };

  return (
    <Box bg="white" px={{ base: 6, xl: 16 }} py={{ base: 10, xl: 16 }}>
      <Box
        bg={colors.offWhite}
        borderRadius="2xl"
        px={{ base: 6, xl: 12 }}
        py={{ base: 8, xl: 12 }}
      >
        <Flex
          flexDir="column"
          gap={10}
          alignItems="flex-start"
        >
          {/* Coluna 1 — Texto */}
          <Flex flexDir="column" gap={5} flex={1}>
            <SectionLabel>Formulário</SectionLabel>

            <Text
              fontSize={fontSize.sectionTitle}
              fontWeight={700}
              lineHeight={fontSize.sectionLine}
            >
              <Text as="span" color={colors.navy}>
                Comece sua <br />{" "}
              </Text>
              <Text as="span" color={colors.gold}>
                conversa
              </Text>
              <Text as="span" color={colors.navy}>
                {" "}
                com o{" "}
              </Text>
              <Text as="span" color={colors.gold}>
                Eixo
              </Text>
            </Text>

            <Text
              fontSize={fontSize.body}
              fontWeight={400}
              color={colors.navy}
              lineHeight={1.6}
            >
              Depois de{" "}
              <Text as="span" fontWeight={700}>
                preencher seus dados
              </Text>
              , você <br /> será direcionado para o{" "}
              <Text as="span" fontWeight={700}>
                WhatsApp
              </Text>{" "}
              com uma <br /> mensagem pronta para{" "}
              <Text as="span" fontWeight={700}>
                iniciar o atendimento
              </Text>
              .
            </Text>
          </Flex>

          {/* Coluna 2 — Formulário */}
          <Box
            as="form"
            flex={1}
            w="full"
            onSubmit={handleSubmit}
          >
            <Flex flexDir="column" gap={4}>
              {/* Linha 1: Nome + Telefone */}
              <Box
                display="grid"
                gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr" }}
                gap={4}
              >
                <Flex flexDir="column" gap={2}>
                  <label htmlFor="nome" style={labelStyle}>
                    Nome completo <span style={{ color: "#E53E3E" }}>*</span>
                  </label>
                  <input
                    id="nome"
                    required
                    type="text"
                    placeholder="Digite o seu nome completo"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    style={inputStyle}
                  />
                </Flex>
                <Flex flexDir="column" gap={2}>
                  <label htmlFor="telefone" style={labelStyle}>
                    Telefone / WhatsApp <span style={{ color: "#E53E3E" }}>*</span>
                  </label>
                  <input
                    id="telefone"
                    required
                    type="tel"
                    placeholder="(00) 00000-0000"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    style={inputStyle}
                  />
                </Flex>
              </Box>

              {/* Linha 2: E-mail */}
              <Flex flexDir="column" gap={2}>
                <label htmlFor="email" style={labelStyle}>
                  E-mail <span style={{ color: "#E53E3E" }}>*</span>
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  placeholder="Digite o seu email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                />
              </Flex>

              {/* Linha 3: Tópicos */}
              <Box>
                <label
                  style={{
                    ...labelStyle,
                    display: "block",
                    marginBottom: "12px",
                  }}
                >
                  Você quer falar sobre: <span style={{ color: "#E53E3E" }}>*</span>
                </label>
                <Flex flexWrap="wrap" gap={3}>
                  {TOPICS.map((topic) => {
                    const checked = topics.includes(topic);
                    return (
                      <Box
                        key={topic}
                        as="label"
                        display="flex"
                        alignItems="center"
                        gap={2}
                        cursor="pointer"
                        px={4}
                        py="10px"
                        borderRadius="10px"
                        border="1.5px solid"
                        borderColor={checked ? colors.gold : "#D8D8D8"}
                        bg={checked ? `${colors.gold}18` : "white"}
                        transition="all 0.2s"
                        style={{ userSelect: "none" }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTopic(topic)}
                          style={{ display: "none" }}
                        />
                        <Box
                          w="16px"
                          h="16px"
                          borderRadius="4px"
                          flexShrink={0}
                          border="1.5px solid"
                          borderColor={checked ? colors.gold : "#C0C0C0"}
                          bg={checked ? colors.gold : "white"}
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          transition="all 0.2s"
                        >
                          {checked && (
                            <Box
                              as="span"
                              style={{
                                width: 9,
                                height: 5,
                                borderLeft: "2px solid white",
                                borderBottom: "2px solid white",
                                transform: "rotate(-45deg)",
                                marginTop: "-2px",
                                display: "block",
                              }}
                            />
                          )}
                        </Box>
                        <Text
                          fontSize="14px"
                          fontWeight={500}
                          color={checked ? colors.gold : colors.navy}
                        >
                          {topic}
                        </Text>
                      </Box>
                    );
                  })}
                </Flex>
              </Box>

              {/* Linha 4: Mensagem */}
              <Flex flexDir="column" gap={2}>
                <label htmlFor="mensagem" style={labelStyle}>
                  Mensagem <span style={{ color: "#E53E3E" }}>*</span>
                </label>
                <textarea
                  id="mensagem"
                  required
                  placeholder="Conte um pouco mais sobre o que você precisa ou deseja saber."
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  rows={4}
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </Flex>

              {/* Linha 5: Botão */}
              <Box>
                <button
                  type="submit"
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  <Flex
                    alignItems="center"
                    justifyContent="center"
                    gap={3}
                    bg={colors.navy}
                    color="white"
                    px={7}
                    py={4}
                    borderRadius="10px"
                    fontWeight={600}
                    fontSize="md"
                    transition="opacity 0.2s"
                    _hover={{ opacity: 0.85 }}
                    whiteSpace="nowrap"
                    w="full"
                  >
                    <FaWhatsapp size={20} />
                    Enviar pelo WhatsApp
                  </Flex>
                </button>
              </Box>
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
}

export default ContactForm;
