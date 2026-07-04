import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import * as z from "zod"
import { createUser } from "./lib/create-user.js"
import { getUsers } from "./lib/get-users.js"
import { deleteUser } from "./lib/delete-user.js"

const server = new McpServer({
    name: "simple-mcp-server",
    version: "1.0.0",
    description: "Minimal MCP server with tools and more"
})

server.registerTool(
    "create-user", 
    {
        title: "Create User",
        description: "Create a new user",
        inputSchema: {
            name: z.string(),
            email: z.string().email(),
            phone: z.string(),
            address: z.string(),
        },
        outputSchema: {
            userId: z.string(),
        },
    } as any,
    async (input: any) => {
        const userId = await createUser(input)

        return {
            content: [{ type: "text", text: JSON.stringify({ success: true, userId: String(userId) }, null, 2) }],
            structuredContent: { userId: String(userId) },
        }
    }
)

server.registerTool(
    "get-users",
    {
        title: "Get Users",
        description: "Get all users",
    } as any,
    async () => {
        const users = await getUsers()

        return {
            content: [{ type: "text", text: JSON.stringify(users, null, 2) }],
            structuredContent: { users },
        }
    }
)

server.registerTool(
    "delete-user",
    {
        title: "Delete User",
        description: "Delete a user by ID",
        inputSchema: {
            id: z.number(),
        },
        outputSchema: {
            deleted: z.boolean(),
        },
    } as any,
    async (input: any) => {
        const deleted = await deleteUser(input.id)

        return {
            content: [{ type: "text", text: JSON.stringify({ success: deleted, userId: input.id }, null, 2) }],
            structuredContent: { deleted },
        }
    }
)

server.registerResource(
    "users-list",
    "users://list",
    {
        description: "List of all users",
        mimeType: "application/json",
    },
    async (uri) => {
        const users = await getUsers()

        return {
            contents: [{
                uri: uri.href,
                mimeType: "application/json",
                text: JSON.stringify(users, null, 2),
            }],
        }
    }
)

server.registerResource(
    "user-by-id",
    new ResourceTemplate("users://{id}", {
        list: async () => {
            const users = await getUsers()
            return {
                resources: users.map((u: any) => ({
                    uri: `users://${u.id ?? "unknown"}`,
                    name: u.name,
                    description: `User: ${u.name}`,
                    mimeType: "application/json",
                })),
            }
        },
    }),
    {
        description: "Get a user by ID",
        mimeType: "application/json",
    },
    async (uri, variables) => {
        const users = await getUsers()
        const user = users.find((u: any) => String(u.id) === variables.id)

        return {
            contents: [{
                uri: uri.href,
                mimeType: "application/json",
                text: user ? JSON.stringify(user, null, 2) : JSON.stringify({ error: "User not found" }),
            }],
        }
    }
)

server.registerPrompt(
    "greet-user",
    {
        title: "Greet User",
        description: "Generate a greeting for a user",
        argsSchema: {
            name: z.string(),
        },
    } as any,
    async (input: any) => {
        return {
            messages: [
                {
                    role: "user",
                    content: { type: "text", text: `Generate a friendly welcome message for ${input.name}` },
                },
            ],
        }
    }
)

async function main(): Promise<void> {
    const transport = new StdioServerTransport()
    await server.connect(transport)
}

main()
