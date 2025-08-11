import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

async function main() {
    const server = new McpServer({ 
        name: "glue-mcp", 
        version: "1.0.0" 
    });
}