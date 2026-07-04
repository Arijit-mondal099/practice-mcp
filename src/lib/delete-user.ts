import fs from "node:fs/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, "../db/users.json")

export async function deleteUser(id: number): Promise<boolean> {
  const content = await fs.readFile(DB_PATH, "utf-8")
  const users = JSON.parse(content)

  const index = users.findIndex((u: any) => u.id === id)
  if (index === -1) return false

  users.splice(index, 1)

  await fs.writeFile(DB_PATH, JSON.stringify(users, null, 2))

  return true
}
