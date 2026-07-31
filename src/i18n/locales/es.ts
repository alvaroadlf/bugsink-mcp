export const es = {
    server: {
        startup: "Servidor Bugsink MCP ejecutándose en stdio",
        error: "Error del servidor",
    },
    tools: {
        list_projects: {
            description: "Listar todos los proyectos en la instancia de Bugsink.",
            response: "Se encontraron {{count}} proyecto(s):",
            no_projects: "No se encontraron proyectos.",
        },
        get_project: {
            description: "Obtener información detallada de un proyecto específico incluyendo DSN.",
            args: {
                project_id: "El ID del proyecto",
            },
        },
        list_teams: {
            description: "Listar todos los equipos en la instancia de Bugsink.",
            response: "Se encontraron {{count}} equipo(s):",
            no_teams: "No se encontraron equipos.",
        },
        list_issues: {
            description: "Listar problemas (issues) para un proyecto específico.",
            args: {
                project_id: "El ID del proyecto",
                status: "Filtrar por estado ('unresolved', 'resolved', 'muted')",
                limit: "Máximo de resultados (por defecto: 25)",
            },
            response: "Se encontraron {{count}} problema(s):",
            no_issues: "No se encontraron problemas para el proyecto {{project_id}}.",
        },
        get_issue: {
            description: "Obtener información detallada de un problema específico",
            args: {
                issue_id: "El ID del problema (UUID)",
            },
        },
        list_events: {
            description: "Listar eventos (ocurrencias individuales de error) para un problema.",
            args: {
                issue_id: "El ID del problema (UUID)",
                limit: "Máximo de resultados (por defecto: 10)",
            },
            response: "Se encontraron {{count}} evento(s):",
            no_events: "No se encontraron eventos para el problema {{issue_id}}.",
        },
        get_event: {
            description: "Obtener información detallada de un evento, incluyendo stacktrace completo",
            args: {
                event_id: "El ID del evento (UUID)",
            },
        },
        test_connection: {
            description: "Probar la conectividad con su instancia de Bugsink.",
            success: "Conexión exitosa: {{message}}",
            failure: "Conexión fallida: {{message}}",
        },
        create_project: {
            description: "Crear un nuevo proyecto en un equipo",
            args: {
                team_id: "El UUID del equipo donde crear el proyecto",
                name: "Nombre del proyecto",
                visibility: "Visibilidad (joinable, discoverable, team_members)",
                alert_on_new_issue: "Alerta en nuevo problema",
                alert_on_regression: "Alerta en regresión",
                alert_on_unmute: "Alerta en reactivación",
            },
            success: "Proyecto creado exitosamente:\n  Nombre: {{name}}\n  ID: {{id}}\n  DSN: {{dsn}}",
        },
        update_project: {
            description: "Actualizar configuración de un proyecto",
            args: {
                project_id: "El ID del proyecto a actualizar",
                name: "Nuevo nombre",
                visibility: "Nueva visibilidad",
                alert_on_new_issue: "Nueva config alerta (nuevo issue)",
                alert_on_regression: "Nueva config alerta (regresión)",
                alert_on_unmute: "Nueva config alerta (reactivación)",
                retention_max_event_count: "Nuevo límite de retención",
            },
            success: "Proyecto actualizado exitosamente:\n  Nombre: {{name}}\n  ID: {{id}}\n  Visibilidad: {{visibility}}",
        },
        create_team: {
            description: "Crear un nuevo equipo",
            args: {
                name: "Nombre del equipo",
                visibility: "Visibilidad (joinable, discoverable, hidden)",
            },
            success: "Equipo creado exitosamente:\n  Nombre: {{name}}\n  ID: {{id}}",
        },
        update_team: {
            description: "Actualizar un equipo existente",
            args: {
                team_id: "El ID del equipo",
                name: "Nuevo nombre",
                visibility: "Nueva visibilidad",
            },
            success: "Equipo actualizado exitosamente:\n  Nombre: {{name}}\n  ID: {{id}}\n  Visibilidad: {{visibility}}",
        },
        get_stacktrace: {
            description: "Obtener stacktrace de un evento como Markdown.",
            args: {
                event_id: "El ID del evento (UUID)",
            },
        },
        resolve_issue: {
            description: "Marcar un problema como resuelto.",
            args: {
                issue_id: "El ID del problema (UUID) a resolver",
                mode: "Modo de resolución: 'now' (por defecto), 'latest' o 'next'",
            },
            success: "Problema {{id}} resuelto (modo: {{mode}}).",
        },
        mute_issue: {
            description: "Silenciar un problema.",
            args: {
                issue_id: "El ID del problema (UUID) a silenciar",
            },
            success: "Problema {{id}} silenciado.",
        },
        unmute_issue: {
            description: "Reactivar un problema silenciado.",
            args: {
                issue_id: "El ID del problema (UUID) a reactivar",
            },
            success: "Problema {{id}} reactivado.",
        },
        reopen_issue: {
            description: "Reabrir un problema resuelto o silenciado.",
            args: {
                issue_id: "El ID del problema (UUID) a reabrir",
            },
            success: "Problema {{id}} reabierto.",
        },
        project_issue_summary: {
            description: "Obtener un resumen de problemas y los últimos problemas sin resolver de un proyecto.",
            args: {
                project_id: "El ID del proyecto",
            },
            response: "Resumen del proyecto {{project_id}}:\n  Sin resolver: {{unresolved}}\n  Resueltos: {{resolved}}\n  Silenciados: {{muted}}",
            latest_unresolved: "Últimos problemas sin resolver:",
        },
        get_event_raw: {
            description: "Obtener el JSON raw de un evento específico.",
            args: {
                event_id: "El ID del evento (UUID) a recuperar",
            },
        },
        list_releases: {
            description: "Listar releases de un proyecto.",
            args: {
                project_id: "El ID del proyecto",
            },
            response: "Se encontraron {{count}} release(s):",
            no_releases: "No se encontraron releases para el proyecto {{project_id}}.",
        },
        get_release: {
            description: "Obtener información detallada de una release",
            args: {
                release_id: "El ID de la release (UUID)",
            },
            success: "Release creada exitosamente:\n  Versión: {{version}}\n  ID: {{id}}\n  Fecha: {{date}}",
        },
    },
    format: {
        issue: "[{{type}}] {{value}}\n  ID: {{id}}\n  Estado: {{status}}\n  Ocurrencias: {{digested_events}}\n  Visto primera vez: {{first_seen}}\n  Visto última vez: {{last_seen}}\n  Transacción: {{transaction}}",
        event_header: "Evento {{event_id}}\n  ID Evento: {{id}}\n  Timestamp: {{timestamp}}\n  Ingestado: {{ingested_at}}",
        event_message: "  Mensaje: {{message}}",
        event_exceptions: "  Excepción:",
        event_stacktrace: "    Stacktrace (más reciente primero):",
        event_stacktrace_frame: "      {{filename}}:{{lineno}} en {{function}}",
        event_request: "  Petición: {{method}} {{url}}",
        event_tags: "  Etiquetas",
        event_stacktrace_md: "Stacktrace (Markdown)",
        project_list_item: "- {{name}} (ID: {{id}}, Slug: {{slug}})",
        project_details: "Proyecto: {{name}}\nID: {{id}}\nSlug: {{slug}}\nEquipo: {{team}}\nDSN: {{dsn}}\nVisibilidad: {{visibility}}\nEventos (Digested/Stored): {{digested_events}}/{{stored_events}}\nRetención: {{retention}}\nAlertas (New/Reg/Unmute): {{alert_new_issue}}/{{alert_regression}}/{{alert_unmute}}",
        team_list_item: "- {{name}} (ID: {{id}}, Visibilidad: {{visibility}})",
        release_list_item: "- {{version}} (ID: {{id}}, Fecha: {{date_released}})",
    },
    common: {
        na: "N/A",
        unknown: "Desconocido",
        empty: "Vacío",
    },
    env: {
        error_required_vars: "Error: Se requieren las variables de entorno BUGSINK_URL y BUGSINK_TOKEN",
        set_in_mcp_config: "Configúralas en tu configuración MCP:",
    }
};
