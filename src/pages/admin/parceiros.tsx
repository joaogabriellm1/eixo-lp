import { useState } from "react";
import { GetServerSideProps } from "next";
import Head from "next/head";
import Image from "next/image";
import { prisma } from "@/lib/prisma";

type Partner = {
  id: number;
  name: string;
  url: string;
  logoFilename: string;
};

type Props = { partners: Partner[] };

function AdminParceiros({ partners: initial }: Props) {
  const [partners, setPartners] = useState<Partner[]>(initial);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [logo, setLogo] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );
  const [msg, setMsg] = useState("");

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !url || !logo) return;
    setStatus("loading");

    const form = new FormData();
    form.append("name", name);
    form.append("url", url);
    form.append("logo", logo);

    const res = await fetch("/api/partners/add", { method: "POST", body: form });
    const data = await res.json();

    if (res.ok) {
      setStatus("ok");
      setMsg("Parceiro cadastrado! Recarregue para ver na lista.");
      setName("");
      setUrl("");
      setLogo(null);
      (document.getElementById("logo-input") as HTMLInputElement).value = "";
    } else {
      setStatus("error");
      setMsg(data.error || "Erro ao cadastrar.");
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Remover este parceiro?")) return;
    const res = await fetch(`/api/partners/delete?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) setPartners((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <>
      <Head>
        <title>Admin — Parceiros</title>
        <meta name="robots" content="noindex, nofollow" />
        <style>{`a { text-decoration: none; }`}</style>
      </Head>

      <div style={styles.page}>
        <h1 style={styles.h1}>Parceiros do Eixo</h1>

        {/* Formulário de cadastro */}
        <form onSubmit={handleAdd} style={styles.form}>
          <h2 style={styles.h2}>Cadastrar novo parceiro</h2>

          <label style={styles.label}>Nome da empresa</label>
          <input
            style={styles.input}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Empresa XYZ"
            required
          />

          <label style={styles.label}>URL do site</label>
          <input
            style={styles.input}
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://..."
            required
          />

          <label style={styles.label}>Logo (PNG / JPG)</label>
          <input
            id="logo-input"
            style={styles.input}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => setLogo(e.target.files?.[0] || null)}
            required
          />

          <button
            type="submit"
            disabled={status === "loading"}
            style={styles.button}
          >
            {status === "loading" ? "Salvando..." : "Cadastrar"}
          </button>

          {status === "ok" && <p style={styles.ok}>{msg}</p>}
          {status === "error" && <p style={styles.err}>{msg}</p>}
        </form>

        {/* Lista de parceiros */}
        <h2 style={{ ...styles.h2, marginTop: 40 }}>
          Parceiros cadastrados ({partners.length})
        </h2>

        {partners.length === 0 ? (
          <p style={{ color: "#888" }}>Nenhum parceiro cadastrado ainda.</p>
        ) : (
          <div style={styles.grid}>
            {partners.map((p) => (
              <div key={p.id} style={styles.card}>
                <div style={styles.logoWrap}>
                  <Image
                    src={`/api/logos/${p.logoFilename}`}
                    alt={p.name}
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>
                <p style={styles.cardName}>{p.name}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.cardUrl}
                >
                  {p.url}
                </a>
                <button
                  onClick={() => handleDelete(p.id)}
                  style={styles.deleteBtn}
                >
                  Remover
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

AdminParceiros.noFooter = true;

export default AdminParceiros;

export const getServerSideProps: GetServerSideProps = async () => {
  const partners = await prisma.partner.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, url: true, logoFilename: true },
  });
  return { props: { partners } };
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: 800,
    margin: "0 auto",
    padding: "40px 24px 80px",
    fontFamily: "sans-serif",
  },
  h1: { fontSize: 28, fontWeight: 700, color: "#2A3F5F", marginBottom: 32 },
  h2: { fontSize: 20, fontWeight: 700, color: "#2A3F5F", marginBottom: 16 },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    background: "#d5d5d5",
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
  },
  label: { fontSize: 13, fontWeight: 600, color: "#2A3F5F" },
  input: {
    border: "1.5px solid #ddd",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 15,
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },
  button: {
    marginTop: 8,
    background: "#AD9160",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "12px 24px",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
  },
  ok: { color: "#2e7d32", fontWeight: 600, margin: 0 },
  err: { color: "#c62828", fontWeight: 600, margin: 0 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 16,
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 16,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    alignItems: "center",
  },
  logoWrap: {
    position: "relative",
    width: 120,
    height: 70,
  },
  cardName: { fontSize: 14, fontWeight: 700, color: "#2A3F5F", margin: 0 },
  cardUrl: {
    fontSize: 11,
    color: "#AD9160",
    wordBreak: "break-all",
    textAlign: "center",
    textDecoration: "none",
  },
  deleteBtn: {
    background: "#fee",
    border: "1px solid #fcc",
    borderRadius: 6,
    padding: "4px 12px",
    fontSize: 12,
    color: "#c62828",
    cursor: "pointer",
  },
};
