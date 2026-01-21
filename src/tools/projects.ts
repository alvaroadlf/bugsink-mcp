
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BugsinkClient } from "../bugsink-client.js";
import { i18n } from "../i18n/index.js";

export function registerProjectTools(server: McpServer, client: BugsinkClient) {
    // List Projects
    server.tool(
        "list_projects",
        i18n.t("tools.list_projects.description"),
        {},
        async () => {
            const response = await client.listProjects();

            if (response.results.length === 0) {
                return {
                    content: [{ type: "text", text: i18n.t("tools.list_projects.no_projects") }],
                };
            }

            const text = response.results.map(p =>
                i18n.t("format.project_list_item", {
                    name: p.name,
                    id: p.id,
                    slug: p.slug,
                    dsn: p.dsn
                })
            ).join('\n');

            return {
                content: [{ type: "text", text: `${i18n.t("tools.list_projects.response", { count: response.results.length })}\n\n${text}` }],
            };
        }
    );

    // Get Project Details
    server.tool(
        "get_project",
        i18n.t("tools.get_project.description"),
        {
            project_id: z.number().describe(i18n.t("tools.get_project.args.project_id")),
        },
        async ({ project_id }: { project_id: number }) => {
            const project = await client.getProject(project_id);

            const text = i18n.t("format.project_details", {
                name: project.name,
                id: project.id,
                slug: project.slug,
                team: project.team,
                dsn: project.dsn,
                visibility: project.visibility,
                digested_events: project.digested_event_count,
                stored_events: project.stored_event_count,
                retention: project.retention_max_event_count,
                alert_new_issue: String(project.alert_on_new_issue),
                alert_regression: String(project.alert_on_regression),
                alert_unmute: String(project.alert_on_unmute),
            });

            return {
                content: [{ type: "text", text }],
            };
        }
    );

    // Create Project
    server.tool(
        "create_project",
        i18n.t("tools.create_project.description"),
        {
            team_id: z.string().describe(i18n.t("tools.create_project.args.team_id")),
            name: z.string().describe(i18n.t("tools.create_project.args.name")),
            visibility: z.enum(['joinable', 'discoverable', 'team_members']).optional().default('team_members').describe(i18n.t("tools.create_project.args.visibility")),
            alert_on_new_issue: z.boolean().optional().default(true).describe(i18n.t("tools.create_project.args.alert_on_new_issue")),
            alert_on_regression: z.boolean().optional().default(true).describe(i18n.t("tools.create_project.args.alert_on_regression")),
            alert_on_unmute: z.boolean().optional().default(true).describe(i18n.t("tools.create_project.args.alert_on_unmute")),
        },
        async ({ team_id, name, visibility, alert_on_new_issue, alert_on_regression, alert_on_unmute }: { team_id: string; name: string; visibility?: 'joinable' | 'discoverable' | 'team_members'; alert_on_new_issue?: boolean; alert_on_regression?: boolean; alert_on_unmute?: boolean }) => {
            const project = await client.createProject({
                team: team_id,
                name,
                visibility,
                alert_on_new_issue,
                alert_on_regression,
                alert_on_unmute,
            });

            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.create_project.success", {
                        name: project.name,
                        id: String(project.id),
                        dsn: project.dsn
                    })
                }],
            };
        }
    );

    // Update Project
    server.tool(
        "update_project",
        i18n.t("tools.update_project.description"),
        {
            project_id: z.number().describe(i18n.t("tools.update_project.args.project_id")),
            name: z.string().optional().describe(i18n.t("tools.update_project.args.name")),
            visibility: z.enum(['joinable', 'discoverable', 'team_members']).optional().describe(i18n.t("tools.update_project.args.visibility")),
            alert_on_new_issue: z.boolean().optional().describe(i18n.t("tools.update_project.args.alert_on_new_issue")),
            alert_on_regression: z.boolean().optional().describe(i18n.t("tools.update_project.args.alert_on_regression")),
            alert_on_unmute: z.boolean().optional().describe(i18n.t("tools.update_project.args.alert_on_unmute")),
            retention_max_event_count: z.number().optional().describe(i18n.t("tools.update_project.args.retention_max_event_count")),
        },
        async ({ project_id, name, visibility, alert_on_new_issue, alert_on_regression, alert_on_unmute, retention_max_event_count }: { project_id: number; name?: string; visibility?: 'joinable' | 'discoverable' | 'team_members'; alert_on_new_issue?: boolean; alert_on_regression?: boolean; alert_on_unmute?: boolean; retention_max_event_count?: number }) => {
            // Filter out undefined values
            const input = Object.fromEntries(
                Object.entries({ name, visibility, alert_on_new_issue, alert_on_regression, alert_on_unmute, retention_max_event_count }).filter(([_, v]) => v !== undefined)
            );

            const project = await client.updateProject(project_id, input);

            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.update_project.success", {
                        name: project.name,
                        id: String(project.id),
                        visibility: project.visibility
                    })
                }],
            };
        }
    );
}
