import fs from "node:fs/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, "../db/users.json")

export async function getUsers() {
  const content = await fs.readFile(DB_PATH, "utf-8")
  return JSON.parse(content)
}
