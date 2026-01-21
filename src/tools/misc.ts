
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BugsinkClient } from "../bugsink-client.js";
import { i18n } from "../i18n/index.js";

export function registerTeamTools(server: McpServer, client: BugsinkClient) {
    server.tool(
        "list_teams",
        i18n.t("tools.list_teams.description"),
        {},
        async () => {
            const response = await client.listTeams();

            if (response.results.length === 0) {
                return {
                    content: [{ type: "text", text: i18n.t("tools.list_teams.no_teams") }],
                };
            }

            const text = response.results.map(t =>
                i18n.t("format.team_list_item", {
                    name: t.name,
                    id: t.id,
                    visibility: t.visibility
                })
            ).join('\n');

            return {
                content: [{ type: "text", text: `${i18n.t("tools.list_teams.response", { count: response.results.length })}\n\n${text}` }],
            };
        }
    );

    server.tool(
        "create_team",
        i18n.t("tools.create_team.description"),
        {
            name: z.string().describe(i18n.t("tools.create_team.args.name")),
            visibility: z.enum(['joinable', 'discoverable', 'hidden']).optional().default('discoverable').describe(i18n.t("tools.create_team.args.visibility")),
        },
        async ({ name, visibility }: { name: string; visibility?: 'joinable' | 'discoverable' | 'hidden' }) => {
            const team = await client.createTeam({
                name,
                visibility: visibility as 'joinable' | 'discoverable' | 'hidden',
            });

            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.create_team.success", {
                        name: team.name,
                        id: team.id
                    })
                }],
            };
        }
    );

    server.tool(
        "update_team",
        i18n.t("tools.update_team.description"),
        {
            team_id: z.string().describe(i18n.t("tools.update_team.args.team_id")),
            name: z.string().optional().describe(i18n.t("tools.update_team.args.name")),
            visibility: z.enum(['joinable', 'discoverable', 'hidden']).optional().describe(i18n.t("tools.update_team.args.visibility")),
        },
        async ({ team_id, name, visibility }: { team_id: string; name?: string; visibility?: 'joinable' | 'discoverable' | 'hidden' }) => {
            const input = Object.fromEntries(
                Object.entries({ name, visibility }).filter(([_, v]) => v !== undefined)
            );

            const team = await client.updateTeam(team_id, input);

            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.update_team.success", {
                        name: team.name,
                        id: team.id,
                        visibility: team.visibility
                    })
                }],
            };
        }
    );
}

export function registerReleaseTools(server: McpServer, client: BugsinkClient) {
    server.tool(
        "list_releases",
        i18n.t("tools.list_releases.description"),
        {
            project_id: z.number().describe(i18n.t("tools.list_releases.args.project_id")),
        },
        async ({ project_id }: { project_id: number }) => {
            const response = await client.listReleases(project_id);

            if (response.results.length === 0) {
                return {
                    content: [{ type: "text", text: i18n.t("tools.list_releases.no_releases", { project_id }) }],
                };
            }

            const text = response.results.map(r =>
                i18n.t("format.release_list_item", {
                    version: r.version || i18n.t("common.empty"),
                    id: r.id,
                    date_released: r.date_released
                })
            ).join('\n');

            return {
                content: [{ type: "text", text: `${i18n.t("tools.list_releases.response", { count: response.results.length })}\n\n${text}` }],
            };
        }
    );

    server.tool(
        "get_release",
        i18n.t("tools.get_release.description"),
        {
            release_id: z.string().describe(i18n.t("tools.get_release.args.release_id")),
        },
        async ({ release_id }: { release_id: string }) => {
            const release = await client.getRelease(release_id);

            return {
                content: [{
                    type: "text",
                    text: i18n.t("tools.get_release.success", {
                        version: release.version || i18n.t("common.empty"),
                        id: release.id,
                        project: release.project,
                        date: release.date_released,
                        semver: release.semver || i18n.t("common.na"),
                        is_semver: release.is_semver !== undefined ? String(release.is_semver) : i18n.t("common.na"),
                    })
                }],
            };
        }
    );

    server.tool(
        "create_release",
        "Create a new release for a project",
        {
            project_id: z.number().describe("The project ID to create the release for"),
            version: z.string().describe("The release version string (e.g., '1.0.0', 'v2.3.1')"),
            timestamp: z.string().optional().describe("Release timestamp (ISO 8601 format). Defaults to now."),
        },
        async ({ project_id, version, timestamp }: { project_id: number; version: string; timestamp?: string }) => {
            const release = await client.createRelease({
                project: project_id,
                version,
                timestamp,
            });

            return {
                content: [{
                    type: "text",
                    text: `Release created successfully:\n  Version: ${release.version}\n  ID: ${release.id}\n  Released: ${release.date_released}`
                }],
            };
        }
    );
}
