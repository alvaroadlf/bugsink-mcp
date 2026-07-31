
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BugsinkClient } from "../bugsink-client.js";
import { i18n } from "../i18n/index.js";
import { formatEvent } from "../utils/formatting.js";

export function registerEventTools(server: McpServer, client: BugsinkClient) {
    // List Events with Filtering
    server.tool(
        "list_events",
        i18n.t("tools.list_events.description"),
        {
            issue_id: z.string().describe(i18n.t("tools.list_events.args.issue_id")),
            limit: z.number().optional().default(10).describe(i18n.t("tools.list_events.args.limit")),
            browser: z.string().optional().describe("Filter by browser name (e.g., 'Chrome', 'Firefox')"),
            os: z.string().optional().describe("Filter by OS name (e.g., 'Windows', 'Mac OS')"),
            error_message: z.string().optional().describe("Filter by specific error message content"),
        },
        async ({ issue_id, limit, browser, os, error_message }: { issue_id: string; limit: number; browser?: string; os?: string; error_message?: string }) => {
            // Fetch a larger batch if filtering to ensure we find matches, or just standard limit if supported by API?
            // Since API doesn't document filtering, we fetch more items then filter client-side.
            const fetchLimit = (browser || os || error_message) ? 50 : limit;

            const response = await client.listEvents(issue_id, { limit: fetchLimit });

            let results = response.results;

            // Client-side filtering
            if (browser) {
                results = results.filter(e => e.data?.browser?.name?.toLowerCase().includes(browser.toLowerCase()));
            }
            if (os) {
                results = results.filter(e => e.data?.os?.name?.toLowerCase().includes(os.toLowerCase()));
            }
            if (error_message) {
                results = results.filter(e => e.data?.message?.toLowerCase().includes(error_message.toLowerCase()));
            }

            // Re-slice to requested limit after filtering
            if (browser || os || error_message) {
                results = results.slice(0, limit);
            }

            if (results.length === 0) {
                return {
                    content: [{ type: "text", text: i18n.t("tools.list_events.no_events", { issue_id }) + (browser || os || error_message ? " (matching filters)" : "") }],
                };
            }

            const text = results.map(e => formatEvent(e, false)).join('\n\n---\n\n');

            return {
                content: [{ type: "text", text: `${i18n.t("tools.list_events.response", { count: results.length })}\n\n${text}` }],
            };
        }
    );

    // Get Event Details
    server.tool(
        "get_event",
        i18n.t("tools.get_event.description"),
        {
            event_id: z.string().describe(i18n.t("tools.get_event.args.event_id")),
        },
        async ({ event_id }: { event_id: string }) => {
            const event = await client.getEvent(event_id);

            try {
                const stacktrace = await client.getEventStacktrace(event_id);
                event.stacktrace_md = stacktrace;
            } catch (e) {
                // Ignore
            }

            return {
                content: [{ type: "text", text: formatEvent(event, true) }],
            };
        }
    );

    // Get Stacktrace
    server.tool(
        "get_stacktrace",
        i18n.t("tools.get_stacktrace.description"),
        {
            event_id: z.string().describe(i18n.t("tools.get_stacktrace.args.event_id")),
        },
        async ({ event_id }: { event_id: string }) => {
            const markdown = await client.getEventStacktrace(event_id);

            return {
                content: [{ type: "text", text: markdown }],
            };
        }
    );

    // Get Raw Event JSON
    server.tool(
        "get_event_raw",
        i18n.t("tools.get_event_raw.description"),
        {
            event_id: z.string().describe(i18n.t("tools.get_event_raw.args.event_id")),
        },
        async ({ event_id }: { event_id: string }) => {
            const json = await client.getEventRaw(event_id);

            return {
                content: [{ type: "text", text: json }],
            };
        }
    );
}
