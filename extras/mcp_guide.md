# Model Context Protocol (MCP) Guide

MCP is an open protocol that standardizes how applications provide
context to LLMs. Think of it as "USB-C for AI applications."

## What is MCP?

- **Host**: The application (e.g., Claude Desktop, IDE)
- **Client**: Connects to MCP servers
- **Server**: Provides resources, tools, and prompts

## Key Concepts

### Resources

Expose data to the LLM (files, databases, APIs):

```python
# Example MCP resource
@mcp.resource("config://app")
def get_config() -> str:
    """Read configuration file."""
    return read_file("config.json")
```

### Tools

Functions the LLM can execute:

```python
@mcp.tool()
def calculate(expression: str) -> str:
    """Evaluate a math expression."""
    return str(eval(expression))
```

### Prompts

Reusable prompt templates:

```python
@mcp.prompt()
def review_code(code: str) -> str:
    return f"Review this code:\n\n{code}"
```

## Why Use MCP?

- **Standardized**: One protocol for all LLM integrations
- **Secure**: Granular permission control
- **Extensible**: Easy to add new capabilities
- **Portable**: Works with any MCP-compatible host

## Getting Started

```bash
pip install mcp

# Create a simple MCP server
python -c "
from mcp.server import Server

server = Server('my-server')

@server.tool()
def hello(name: str) -> str:
    return f'Hello, {name}!'

server.run()
"
```

## MCP vs. Function Calling

| Aspect | MCP | Traditional Function Calling |
|--------|-----|------------------------------|
| Standard | Universal protocol | Provider-specific |
| Transport | stdio, SSE, WebSocket | HTTP only |
| Discovery | Automatic | Manual documentation |
| Permissions | Built-in | Custom implementation |
| Tools | Any capability | API endpoints only |

## Further Reading

- MCP Specification
- MCP Python SDK documentation
- Example MCP servers on GitHub
