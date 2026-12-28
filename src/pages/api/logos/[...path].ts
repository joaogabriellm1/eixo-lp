import type { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import path from "path";

const LOGOS_DIR = path.join(process.cwd(), "public", "logos");

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const segments = req.query.path as string[];
  const filePath = path.join(LOGOS_DIR, ...segments);

  if (!filePath.startsWith(LOGOS_DIR + path.sep) && filePath !== LOGOS_DIR) {
    return res.status(400).end();
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return res.status(404).end();
  }

  const ext = path.extname(filePath).toLowerCase();
  res.setHeader("Content-Type", MIME[ext] ?? "application/octet-stream");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");

  fs.createReadStream(filePath).pipe(res);
}
