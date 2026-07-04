# MCP Practice

Minimal MCP (Model Context Protocol) server and client example with tools, resources, prompts, and LLM integration.

## Setup

```bash
npm install
cp .env.example .env
# Add your GROQ_API_KEY to .env
```

## Usage

### Build the server

```bash
npx tsc
```

### Run the client

```bash
npm run client:dev
```

### Run the server directly

```bash
npm run server:dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `GROQ_API_KEY` | API key for Groq LLM provider |

## Project Structure

```
src/
  client.ts      # MCP client with CLI menu and LLM integration
  server.ts      # MCP server with tools, resources, prompts
  lib/           # Library modules for user CRUD operations
  db/            # JSON file-based database
```
