
import { Issue, Event } from "../bugsink-client.js";
import { i18n } from "../i18n/index.js";

// Helper to derive status from issue flags
export function getIssueStatus(issue: Issue) {
    if (issue.is_resolved) return 'resolved';
    if (issue.is_muted) return 'muted';
    return 'unresolved';
}

// Helper to format issue for display
export function formatIssue(issue: Issue) {
    const status = getIssueStatus(issue);
    return i18n.t("format.issue", {
        id: issue.id,
        status: status,
        type: issue.calculated_type,
        value: issue.calculated_value,
        project_id: issue.project,
        stored_events: issue.stored_event_count,
        digested_events: issue.digested_event_count,
        last_seen: issue.last_seen,
        first_seen: issue.first_seen,
        transaction: issue.transaction || i18n.t("common.na")
    });
}

// Helper to format event for display
export function formatEvent(event: Event, includeStacktrace = false) {
    let output = i18n.t("format.event_header", {
        event_id: event.event_id,
        id: event.id,
        timestamp: event.timestamp,
        ingested_at: event.ingested_at || i18n.t("common.na"),
        project_id: event.project,
        issue_id: event.issue
    });

    if (event.data) {
        if (event.data.message) {
            output += `\n${i18n.t("format.event_message", { message: event.data.message })}`;
        }

        if (event.data.exception && event.data.exception.values) {
            output += `\n${i18n.t("format.event_exceptions")}:`;
            event.data.exception.values.forEach(ex => {
                output += `\n  ${ex.type}: ${ex.value}`;

                if (includeStacktrace && ex.stacktrace) {
                    output += `\n  ${i18n.t("format.event_stacktrace")}:`;
                    ex.stacktrace.frames.forEach(frame => {
                        output += `\n    ${i18n.t("format.event_stacktrace_frame", {
                            function: frame.function,
                            filename: frame.filename,
                            lineno: frame.lineno ?? ''
                        })}`;
                        if (frame.context_line) {
                            output += `\n      ${frame.context_line.trim()}`;
                        }
                    });
                }
            });
        }

        if (event.data.request) {
            output += `\n${i18n.t("format.event_request", {
                method: event.data.request.method || 'GET',
                url: event.data.request.url || i18n.t("common.unknown")
            })}`;
        }

        if (event.data.tags) {
            output += `\n${i18n.t("format.event_tags")}: ${JSON.stringify(event.data.tags, null, 2)}`;
        }
    }

    // Use pre-rendered markdown if available and requested
    if (includeStacktrace && event.stacktrace_md) {
        output += `\n\n${i18n.t("format.event_stacktrace_md")}:\n${event.stacktrace_md}`;
    }

    return output;
}
