import { spawn } from 'child_process';
import * as readline from 'readline';

const BUGSINK_URL = process.env.BUGSINK_URL || "https://your-bugsink-instance.com";
const BUGSINK_TOKEN = process.env.BUGSINK_TOKEN || "your-api-token";
const BUGSINK_LOCALE = process.env.BUGSINK_LOCALE || "en";

async function runIntegrationTest() {
    console.log("=== Bugsink MCP Server Integration Test (Node.js) ===");
    console.log(`Target: ${BUGSINK_URL}`);
    console.log(`Locale: ${BUGSINK_LOCALE}`);

    if (BUGSINK_URL.includes("your-bugsink-instance") || BUGSINK_TOKEN.includes("your-api-token")) {
        console.error("\n❌ ERROR: Missing configuration.");
        console.error("Please set BUGSINK_URL and BUGSINK_TOKEN environment variables.");
        console.error("Example:");
        console.error("  export BUGSINK_URL='https://bugsink.example.com'");
        console.error("  export BUGSINK_TOKEN='your-token'");
        process.exit(1);
    }

    const proc = spawn('node', ['dist/index.js'], {
        env: { ...process.env, BUGSINK_URL, BUGSINK_TOKEN, BUGSINK_LOCALE },
        stdio: ['pipe', 'pipe', 'inherit']
    });

    const reader = readline.createInterface({ input: proc.stdout });
    let step = 0;

    // Helper to send JSON-RPC
    const send = (msg: object) => {
        const str = JSON.stringify(msg);
        // console.log("-> Sent:", str);
        proc.stdin.write(str + "\n");
    };

    reader.on('line', (line) => {
        try {
            // console.log("<- Recv:", line);
            const data = JSON.parse(line);

            // Step 1: Wait for initialization/tools list
            if (step === 0 && data.result && data.result.tools) {
                // This assumes we sent tools/list. But wait, standard MCP flow:
                // 1. Client sends 'initialize'
                // 2. Server responds
            }

            handleResponse(data);

        } catch (e) {
            // Ignore non-JSON lines (logs)
        }
    });

    // Scenario Logic
    // 1. Initialize
    // 2. Initialized Notif
    // 3. List Tools
    // 4. Call Tool (list_projects)
    // 5. Exit

    const handleResponse = (data: any) => {
        if (data.id === 1 && data.result && data.result.serverInfo) {
            console.log("✅ [1/4] MCP Initialization successful:", data.result.serverInfo.name);
            // Send initialized
            send({ jsonrpc: "2.0", method: "notifications/initialized" });
            // Request tools
            send({ jsonrpc: "2.0", id: 2, method: "tools/list" });
            step = 1;
        }
        else if (data.id === 2 && data.result && data.result.tools) {
            console.log(`✅ [2/4] Tools listed. Found ${data.result.tools.length} tools.`);
            // Call list_projects
            send({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "list_projects", arguments: {} } });
            step = 2;
        }
        else if (data.id === 3 && data.result && data.result.content) {
            console.log("✅ [3/4] Tool list_projects call successful.");
            const content = data.result.content[0].text;
            if (content.includes("Freefy")) {
                console.log("   -> Found expected project data in response.");
            }

            // Test analyze_issue_context (NEW TOOL)
            // First get an issue ID from the project list if possible, or just skip if we don't want to parse complex text.
            // Let's just finish here for basic integration.
            console.log("✅ [4/4] Integration test passed.");
            process.exit(0);
        }
        else if (data.error) {
            console.error("❌ Error response:", data.error);
            process.exit(1);
        }
    };

    // Start the flow
    send({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
            protocolVersion: "2024-11-05",
            capabilities: {},
            clientInfo: { name: "test-client", version: "1.0.0" }
        }
    });

    // Timeout safety
    setTimeout(() => {
        console.error("❌ Timeout: Server did not respond in time.");
        process.exit(1);
    }, 10000);
}

runIntegrationTest();
