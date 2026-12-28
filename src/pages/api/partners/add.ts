import type { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import fs from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";

export const config = {
  api: { bodyParser: false },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") return res.status(405).end();

  const logosDir = path.join(process.cwd(), "public", "logos");
  if (!fs.existsSync(logosDir)) fs.mkdirSync(logosDir, { recursive: true });

  const form = formidable({ keepExtensions: true, uploadDir: logosDir });

  try {
    const [fields, files] = await form.parse(req);

    const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
    const url = Array.isArray(fields.url) ? fields.url[0] : fields.url;
    const logoFile = Array.isArray(files.logo) ? files.logo[0] : files.logo;

    if (!name || !url || !logoFile) {
      return res.status(400).json({ error: "Campos obrigatórios ausentes." });
    }

    const ext = path.extname(logoFile.originalFilename || ".png");
    const filename = `${Date.now()}${ext}`;
    const finalPath = path.join(logosDir, filename);

    fs.renameSync(logoFile.filepath, finalPath);

    await prisma.partner.create({
      data: { name, url, logoFilename: filename },
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno ao salvar parceiro." });
  }
}
