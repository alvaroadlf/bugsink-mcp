#!/usr/bin/env node

import { i18n } from "./i18n/index.js";
import { BugsinkServer } from "./server.js";

// Environment configuration
const BUGSINK_URL = process.env.BUGSINK_URL;
const BUGSINK_TOKEN = process.env.BUGSINK_TOKEN;

if (!BUGSINK_URL || !BUGSINK_TOKEN) {
  console.error(i18n.t("env.error_required_vars"));
  console.error("");
  console.error(i18n.t("env.set_in_mcp_config"));
  console.error('  "env": {');
  console.error('    "BUGSINK_URL": "https://your-bugsink-instance.com",');
  console.error('    "BUGSINK_TOKEN": "your-api-token"');
  console.error('  }');
  process.exit(1);
}

// Start Server
const server = new BugsinkServer(BUGSINK_URL, BUGSINK_TOKEN);
server.start().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
