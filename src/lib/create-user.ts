import fs from "node:fs/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, "../db/users.json")

export async function createUser(user: {
  name: string
  email: string
  address: string
  phone: string
}): Promise<number> {
  const content = await fs.readFile(DB_PATH, "utf-8")
  const users = JSON.parse(content)

  const id = users.length + 1

  users.push({ id, ...user })

  await fs.writeFile(DB_PATH, JSON.stringify(users, null, 2))

  return id
}
