export const en = {
    server: {
        startup: "Bugsink MCP Server running on stdio",
        error: "Server error",
    },
    tools: {
        list_projects: {
            description: "List all projects in the Bugsink instance.",
            response: "Found {{count}} project(s):",
            no_projects: "No projects found.",
        },
        get_project: {
            description: "Get detailed information about a specific project including DSN.",
            args: {
                project_id: "The project ID",
            },
        },
        list_teams: {
            description: "List all teams in the Bugsink instance.",
            response: "Found {{count}} team(s):",
            no_teams: "No teams found.",
        },
        list_issues: {
            description: "List issues for a specific project. Issues represent grouped error occurrences.",
            args: {
                project_id: "The project ID to list issues for",
                status: "Filter by status ('unresolved', 'resolved', 'muted')",
                limit: "Max results (default: 25)",
            },
            response: "Found {{count}} issue(s):",
            no_issues: "No issues found for project {{project_id}}.",
        },
        get_issue: {
            description: "Get detailed information about a specific issue",
            args: {
                issue_id: "The issue ID (UUID) to retrieve",
            },
        },
        list_events: {
            description: "List events (individual error occurrences) for a specific issue.",
            args: {
                issue_id: "The issue ID (UUID) to list events for",
                limit: "Max results (default: 10)",
            },
            response: "Found {{count}} event(s):",
            no_events: "No events found for issue {{issue_id}}.",
        },
        get_event: {
            description: "Get detailed information about a specific event, including full stacktrace and context",
            args: {
                event_id: "The event ID (UUID) to retrieve",
            },
        },
        test_connection: {
            description: "Test connectivity to your Bugsink instance.",
            success: "Connection successful: {{message}}",
            failure: "Connection failed: {{message}}",
        },
        create_project: {
            description: "Create a new project in a team",
            args: {
                team_id: "The team UUID to create the project in",
                name: "The project name",
                visibility: "Visibility (joinable, discoverable, team_members)",
                alert_on_new_issue: "Alert on new issue",
                alert_on_regression: "Alert on regression",
                alert_on_unmute: "Alert on unmute",
            },
            success: "Project created successfully:\n  Name: {{name}}\n  ID: {{id}}\n  DSN: {{dsn}}",
        },
        update_project: {
            description: "Update an existing project's settings",
            args: {
                project_id: "The project ID to update",
                name: "New name",
                visibility: "New visibility",
                alert_on_new_issue: "New alert setting (new issue)",
                alert_on_regression: "New alert setting (regression)",
                alert_on_unmute: "New alert setting (unmute)",
                retention_max_event_count: "New retention limit",
            },
            success: "Project updated successfully:\n  Name: {{name}}\n  ID: {{id}}\n  Visibility: {{visibility}}",
        },
        create_team: {
            description: "Create a new team",
            args: {
                name: "The team name",
                visibility: "Visibility (joinable, discoverable, hidden)",
            },
            success: "Team created successfully:\n  Name: {{name}}\n  ID: {{id}}",
        },
        update_team: {
            description: "Update an existing team",
            args: {
                team_id: "The team ID",
                name: "New name",
                visibility: "New visibility",
            },
            success: "Team updated successfully:\n  Name: {{name}}\n  ID: {{id}}\n  Visibility: {{visibility}}",
        },
        get_stacktrace: {
            description: "Get an event's stacktrace as pre-rendered Markdown. More readable than raw frame data.",
            args: {
                event_id: "The event ID (UUID) to get stacktrace for",
            },
        },
        resolve_issue: {
            description: "Mark an issue as resolved.",
            args: {
                issue_id: "The issue ID (UUID) to resolve",
                mode: "Resolution mode: 'now' (default), 'latest', or 'next'",
            },
            success: "Issue {{id}} resolved (mode: {{mode}}).",
        },
        mute_issue: {
            description: "Mute an issue.",
            args: {
                issue_id: "The issue ID (UUID) to mute",
            },
            success: "Issue {{id}} muted.",
        },
        unmute_issue: {
            description: "Unmute an issue.",
            args: {
                issue_id: "The issue ID (UUID) to unmute",
            },
            success: "Issue {{id}} unmuted.",
        },
        reopen_issue: {
            description: "Reopen a resolved or muted issue.",
            args: {
                issue_id: "The issue ID (UUID) to reopen",
            },
            success: "Issue {{id}} reopened.",
        },
        project_issue_summary: {
            description: "Get a summary of issue counts and latest unresolved issues for a project.",
            args: {
                project_id: "The project ID",
            },
            response: "Project {{project_id}} issue summary:\n  Unresolved: {{unresolved}}\n  Resolved: {{resolved}}\n  Muted: {{muted}}",
            latest_unresolved: "Latest unresolved issues:",
        },
        get_event_raw: {
            description: "Get the raw JSON of a specific event.",
            args: {
                event_id: "The event ID (UUID) to retrieve",
            },
        },
        list_releases: {
            description: "List releases for a project.",
            args: {
                project_id: "The project ID",
            },
            response: "Found {{count}} release(s):",
            no_releases: "No releases found for project {{project_id}}.",
        },
        get_release: {
            description: "Get detailed information about a specific release",
            args: {
                release_id: "The release ID (UUID) to retrieve",
            },
            success: "Release created successfully:\n  Version: {{version}}\n  ID: {{id}}\n  Released: {{date}}",
        },
    },
    format: {
        issue: "[{{type}}] {{value}}\n  ID: {{id}}\n  Status: {{status}}\n  Occurrences: {{digested_events}}\n  First seen: {{first_seen}}\n  Last seen: {{last_seen}}\n  Transaction: {{transaction}}",
        event_header: "Event {{event_id}}\n  Event ID: {{id}}\n  Timestamp: {{timestamp}}\n  Ingested: {{ingested_at}}",
        event_message: "  Message: {{message}}",
        event_exceptions: "  Exception:",
        event_stacktrace: "    Stacktrace (most recent first):",
        event_stacktrace_frame: "      {{filename}}:{{lineno}} in {{function}}",
        event_request: "  Request: {{method}} {{url}}",
        event_tags: "  Tags",
        event_stacktrace_md: "Markdown Stacktrace",
        project_list_item: "- {{name}} (ID: {{id}}, Slug: {{slug}})",
        project_details: "Project: {{name}}\nID: {{id}}\nSlug: {{slug}}\nTeam: {{team}}\nDSN: {{dsn}}\nVisibility: {{visibility}}\nEvents (Digested/Stored): {{digested_events}}/{{stored_events}}\nRetention: {{retention}}\nAlerts (New/Reg/Unmute): {{alert_new_issue}}/{{alert_regression}}/{{alert_unmute}}",
        team_list_item: "- {{name}} (ID: {{id}}, Visibility: {{visibility}})",
        release_list_item: "- {{version}} (ID: {{id}}, Date: {{date_released}})",
    },
    common: {
        na: "N/A",
        unknown: "Unknown",
        empty: "Empty",
    },
    env: {
        error_required_vars: "Error: BUGSINK_URL and BUGSINK_TOKEN environment variables are required",
        set_in_mcp_config: "Set them in your MCP configuration:",
    }
};
