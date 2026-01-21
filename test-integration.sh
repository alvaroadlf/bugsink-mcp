#!/bin/bash
# Bugsink MCP Integration Test Wrapper

# Default values
LOCALE="en"

# Help function
show_help() {
    echo "Usage: ./test-integration.sh [options]"
    echo ""
    echo "Options:"
    echo "  -l, --locale <lang>   Set locale (en|es) [default: en]"
    echo "  -h, --help            Show this help message"
    echo ""
    echo "Environment Variables:"
    echo "  BUGSINK_URL           Your Bugsink instance URL"
    echo "  BUGSINK_TOKEN         Your API Token"
    echo ""
    echo "Example (ES):"
    echo "  export BUGSINK_URL='https://my-bugsink.com'"
    echo "  export BUGSINK_TOKEN='my-token'"
    echo "  ./test-integration.sh -l es"
}

# Parse arguments
while [[ "$#" -gt 0 ]]; do
    case $1 in
        -l|--locale) LOCALE="$2"; shift ;;
        -h|--help) show_help; exit 0 ;;
        *) echo "Unknown parameter passed: $1"; show_help; exit 1 ;;
    esac
    shift
done

# Check dependencies
if ! command -v npm &> /dev/null; then
    echo "Error: npm is not installed"
    exit 1
fi

echo "=== Running Integration Test ==="
echo "Locale: $LOCALE"
echo "--------------------------------"

# Run the Node.js integration test using tsx
# Pass the locale as an environment variable
BUGSINK_LOCALE="$LOCALE" npx tsx src/test-integration.ts
