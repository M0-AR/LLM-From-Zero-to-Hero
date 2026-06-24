# Model Context Protocol (MCP) Guide

## What is MCP?
MCP is an open protocol (Anthropic) that standardizes how LLMs interact with external tools and data sources.

## Key Concepts
- **Resources**: Data sources (files, APIs, databases)
- **Tools**: Functions the LLM can call
- **Prompts**: Reusable prompt templates
- **Transports**: HTTP/SSE or stdio for communication

## Quick Start
```python
# MCP server (Python)
from mcp.server import Server, stdio_server

server = Server("my-server")

@server.tool()
def get_weather(city: str) -> str:
    return f"Weather in {city}: Sunny, 72F"

server.run(stdio_server())
```

## Benefits
- Single protocol for all tool integration
- Auto-discoverable capabilities
- Standardized auth and error handling
- Works with any MCP-compatible client
