
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BugsinkClient } from "../bugsink-client.js";
import { i18n } from "../i18n/index.js";
import { formatIssue, formatEvent, getIssueStatus } from "../utils/formatting.js";

export function registerIssueTools(server: McpServer, client: BugsinkClient) {
    // List Issues
    server.tool(
        "list_issues",
        i18n.t("tools.list_issues.description"),
        {
            project_id: z.number().describe(i18n.t("tools.list_issues.args.project_id")),
            status: z.enum(['unresolved', 'resolved', 'muted']).optional().describe(i18n.t("tools.list_issues.args.status")),
            limit: z.number().optional().default(25).describe(i18n.t("tools.list_issues.args.limit")),
        },
        async ({ project_id, status, limit }: { project_id: number; status?: 'unresolved' | 'resolved' | 'muted'; limit: number }) => {
            const response = await client.listIssues(project_id, { status, limit });

            if (response.results.length === 0) {
                return {
                    content: [{ type: "text", text: i18n.t("tools.list_issues.no_issues", { project_id }) }],
                };
            }

            const text = response.results.map(formatIssue).join('\n\n');

            return {
                content: [{ type: "text", text: `${i18n.t("tools.list_issues.response", { count: response.results.length })}\n\n${text}` }],
            };
        }
    );

    // Get Issue Details
    server.tool(
        "get_issue",
        i18n.t("tools.get_issue.description"),
        {
            issue_id: z.string().describe(i18n.t("tools.get_issue.args.issue_id")),
        },
        async ({ issue_id }: { issue_id: string }) => {
            const issue = await client.getIssue(issue_id);
            const text = formatIssue(issue);
            return {
                content: [{ type: "text", text }],
            };
        }
    );

    // NEW: Analyze Issue Context (Smart Context)
    server.tool(
        "analyze_issue_context",
        "Holistic analysis tool: Retrieves issue details, recent events, and full stacktrace in one go.",
        {
            issue_id: z.string().describe(i18n.t("tools.get_issue.args.issue_id")),
        },
        async ({ issue_id }: { issue_id: string }) => {
            // 1. Fetch Issue
            const issuePromise = client.getIssue(issue_id);

            // 2. Fetch recent events (limit 5)
            const eventsPromise = client.listEvents(issue_id, { limit: 5 });

            const [issue, events] = await Promise.all([issuePromise, eventsPromise]);

            let output = `# Issue Analysis: ${issue.calculated_type}: ${issue.calculated_value}\n\n`;
            output += `## Issue Details\n${formatIssue(issue)}\n\n`;

            output += `## Recent Events (${events.results.length})\n`;

            if (events.results.length > 0) {
                // 3. Fetch Stacktrace for the most recent event
                const latestEvent = events.results[0];
                try {
                    const stacktrace = await client.getEventStacktrace(latestEvent.event_id);
                    latestEvent.stacktrace_md = stacktrace;
                    output += `### Latest Event with Stacktrace\n${formatEvent(latestEvent, true)}\n\n`;
                } catch (e) {
                    output += `### Latest Event (Stacktrace unavailable)\n${formatEvent(latestEvent, false)}\n\n`;
                }

                // List other events briefly
                if (events.results.length > 1) {
                    output += `### Other Recent Events\n`;
                    events.results.slice(1).forEach(e => {
                        output += `\n---\n${formatEvent(e, false)}`;
                    });
                }
            } else {
                output += "No events found for this issue.";
            }

            return {
                content: [{ type: "text", text: output }],
            };
        }
    );

    // Resolve Issue
    server.tool(
        "resolve_issue",
        i18n.t("tools.resolve_issue.description"),
        {
            issue_id: z.string().describe(i18n.t("tools.resolve_issue.args.issue_id")),
            mode: z.enum(['now', 'latest', 'next']).optional().default('now').describe(i18n.t("tools.resolve_issue.args.mode")),
        },
        async ({ issue_id, mode }: { issue_id: string; mode: 'now' | 'latest' | 'next' }) => {
            const issue = await client.resolveIssue(issue_id, mode);
            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.resolve_issue.success", { id: issue.id, mode }),
                }],
            };
        }
    );

    // Mute Issue
    server.tool(
        "mute_issue",
        i18n.t("tools.mute_issue.description"),
        {
            issue_id: z.string().describe(i18n.t("tools.mute_issue.args.issue_id")),
        },
        async ({ issue_id }: { issue_id: string }) => {
            const issue = await client.muteIssue(issue_id);
            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.mute_issue.success", { id: issue.id }),
                }],
            };
        }
    );

    // Unmute Issue
    server.tool(
        "unmute_issue",
        i18n.t("tools.unmute_issue.description"),
        {
            issue_id: z.string().describe(i18n.t("tools.unmute_issue.args.issue_id")),
        },
        async ({ issue_id }: { issue_id: string }) => {
            const issue = await client.unmuteIssue(issue_id);
            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.unmute_issue.success", { id: issue.id }),
                }],
            };
        }
    );

    // Reopen Issue
    server.tool(
        "reopen_issue",
        i18n.t("tools.reopen_issue.description"),
        {
            issue_id: z.string().describe(i18n.t("tools.reopen_issue.args.issue_id")),
        },
        async ({ issue_id }: { issue_id: string }) => {
            const issue = await client.reopenIssue(issue_id);
            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.reopen_issue.success", { id: issue.id }),
                }],
            };
        }
    );

    // Project Issue Summary
    server.tool(
        "project_issue_summary",
        i18n.t("tools.project_issue_summary.description"),
        {
            project_id: z.number().describe(i18n.t("tools.project_issue_summary.args.project_id")),
        },
        async ({ project_id }: { project_id: number }) => {
            const [unresolved, resolved, muted] = await Promise.all([
                client.listIssues(project_id, { status: 'unresolved', limit: 1 }),
                client.listIssues(project_id, { status: 'resolved', limit: 1 }),
                client.listIssues(project_id, { status: 'muted', limit: 1 }),
            ]);

            // Get top 5 latest unresolved issues
            const latestUnresolved = await client.listIssues(project_id, { status: 'unresolved', sort: 'last_seen', order: 'desc', limit: 5 });

            const output = i18n.t("tools.project_issue_summary.response", {
                project_id,
                unresolved: unresolved.results.length,
                resolved: resolved.results.length,
                muted: muted.results.length,
            }) + (latestUnresolved.results.length > 0
                ? "\n\n" + i18n.t("tools.project_issue_summary.latest_unresolved") + "\n" + latestUnresolved.results.map(formatIssue).join('\n\n')
                : "");

            return {
                content: [{ type: "text", text: output }],
            };
        }
    );
}
