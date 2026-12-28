import type { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "DELETE") return res.status(405).end();

  const id = Number(req.query.id);
  if (!id) return res.status(400).json({ error: "ID inválido." });

  try {
    const partner = await prisma.partner.findUnique({ where: { id } });
    if (!partner) return res.status(404).json({ error: "Parceiro não encontrado." });

    const filePath = path.join(
      process.cwd(),
      "public",
      "logos",
      partner.logoFilename
    );
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await prisma.partner.delete({ where: { id } });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao deletar parceiro." });
  }
}
