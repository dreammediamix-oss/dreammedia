import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const uploadRoot = path.join(process.cwd(), "uploads");

export async function saveFile(file: File, folder: "scripts" | "moodboards") {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const safeName = `${randomUUID()}-${file.name.replace(/\s+/g, "-").toLowerCase()}`;
  const targetDir = path.join(uploadRoot, folder);
  const filePath = path.join(targetDir, safeName);

  await mkdir(targetDir, { recursive: true });
  await writeFile(filePath, buffer);

  return `/uploads/${folder}/${safeName}`;
}

export function resolveUploadPath(fileUrl: string) {
  const relativePath = fileUrl.replace(/^\/uploads\//, "");
  return path.join(uploadRoot, relativePath);
}
