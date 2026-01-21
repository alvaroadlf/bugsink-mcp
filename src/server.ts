
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { BugsinkClient } from "./bugsink-client.js";
import { i18n } from "./i18n/index.js";
import { registerProjectTools } from "./tools/projects.js";
import { registerIssueTools } from "./tools/issues.js";
import { registerEventTools } from "./tools/events.js";
import { registerTeamTools, registerReleaseTools } from "./tools/misc.js";

export class BugsinkServer {
    private server: McpServer;
    private client: BugsinkClient;

    constructor(bugsinkUrl: string, bugsinkToken: string) {
        this.client = new BugsinkClient({
            baseUrl: bugsinkUrl,
            apiToken: bugsinkToken,
        });

        this.server = new McpServer({
            name: "@alvaroadlf/bugsink-mcp",
            version: "1.0.0",
        });

        this.registerTools();
    }

    private registerTools() {
        registerProjectTools(this.server, this.client);
        registerIssueTools(this.server, this.client);
        registerEventTools(this.server, this.client);
        registerTeamTools(this.server, this.client);
        registerReleaseTools(this.server, this.client);

        // Test Connection Tool
        this.server.tool(
            "test_connection",
            i18n.t("tools.test_connection.description"),
            {},
            async () => {
                const result = await this.client.testConnection();

                return {
                    content: [{
                        type: "text",
                        text: result.success
                            ? i18n.t("tools.test_connection.success", { message: result.message })
                            : i18n.t("tools.test_connection.failure", { message: result.message })
                    }],
                };
            }
        );
    }

    async start() {
        const transport = new StdioServerTransport();
        await this.server.connect(transport);
        console.error("Bugsink MCP server started");
    }
}
