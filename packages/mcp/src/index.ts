#!/usr/bin/env node
import { createRequire } from 'node:module';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { PVCClient } from '@reaatech/prompt-version-control';
import { renderTemplate } from '@reaatech/prompt-version-control-shared';
import { z } from 'zod';

const PromptGetArgsSchema = z.object({
  promptId: z.string().min(1),
  variables: z.record(z.string(), z.string()).optional(),
});

const API_URL = process.env.PVC_API_URL || 'http://localhost:3000';
const API_KEY = process.env.PVC_API_KEY || '';

const client = new PVCClient({ apiKey: API_KEY, baseUrl: API_URL });

const require = createRequire(import.meta.url);
const { version } = require('../package.json') as { version: string };
const server = new Server(
  {
    name: 'prompt-version-control',
    version,
  },
  {
    capabilities: {
      tools: {},
    },
  },
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'prompt.get',
        description:
          'Retrieve the production version of a prompt with optional variable substitution',
        inputSchema: {
          type: 'object',
          properties: {
            promptId: { type: 'string', description: 'Prompt ID or name' },
            variables: {
              type: 'object',
              additionalProperties: { type: 'string' },
              description: 'Variables to interpolate into the template',
            },
          },
          required: ['promptId'],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === 'prompt.get') {
    const args = PromptGetArgsSchema.parse(request.params.arguments);

    const version = await client.getProduction(args.promptId);
    const { rendered, variablesUsed, missingVariables } = renderTemplate(
      version.template,
      args.variables ?? {},
    );

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              version: version.number,
              content: version.content,
              rendered,
              variablesUsed,
              missingVariables,
              metadata: version.metadata,
            },
            null,
            2,
          ),
        },
      ],
    };
  }

  throw new Error(`Unknown tool: ${request.params.name}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
