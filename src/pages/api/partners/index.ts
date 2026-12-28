import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") return res.status(405).end();

  try {
    const partners = await prisma.partner.findMany({
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, url: true, logoFilename: true },
    });
    return res.status(200).json(partners);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao buscar parceiros." });
  }
}
