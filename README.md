# Claude Tab Context

A Chrome extension that copies your tab group info to the clipboard so Claude Code knows which tabs to work with.

## What it does

When you're using [Claude Code](https://claude.ai/code) and want Claude to interact with specific browser tabs, you need to tell it which tabs are open and what their IDs are. This extension does that in one click.

1. Put the tabs you want Claude to work with into a Chrome tab group
2. Click the extension icon — the tab context is copied to the clipboard instantly
3. Paste the JSON into Claude Code's terminal

Claude Code will then know the tab IDs, titles, and URLs — ready to pass to [Claude in Chrome](https://chromewebstore.google.com/detail/claude-in-chrome/...) MCP tools.

## Output format

```json
{
  "groupId": 42,
  "groupTitle": "Claude (MCP)",
  "tabs": [
    { "tabId": 101, "title": "GitHub", "url": "https://github.com/..." },
    { "tabId": 102, "title": "Docs",   "url": "https://docs.example.com/" }
  ]
}
```

The tab group is automatically renamed to **"Claude (MCP)"** and colored yellow to indicate it's active for Claude.

## Install

### Prerequisites

- [Claude in Chrome](https://chromewebstore.google.com/detail/claude-in-chrome/...) is installed and **running** — this extension only copies the tabs inside the Claude tab group it manages.
- The tabs you want to copy are grouped into a single Chrome tab group (the **Claude tab group**). Only tabs in that group are copied, and the active tab must belong to it.

### Load the extension

1. Clone this repo

   ```sh
   git clone https://github.com/your-name/claude-tab-context.git
   ```

2. Open `chrome://extensions` in Chrome
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** (Japanese UI: **パッケージ化されていない拡張機能を読み込む**) → select the cloned folder
5. (Optional) Pin the extension to the toolbar so the icon is always visible

## Permissions

| Permission | Why |
|---|---|
| `tabs` | Read tab titles and URLs within the group |
| `tabGroups` | Read and rename the tab group |
| `activeTab` | Identify which group the current tab belongs to |
| `clipboardWrite` | Write the JSON to clipboard |

## Usage with Claude Code

Paste the copied JSON and tell Claude which tabs to use:

```
Here are my current browser tabs:
<paste JSON here>

Please open tab 101 and summarize the page.
```

Claude in Chrome's MCP tools (`tabs_context_mcp`, `navigate`, `read_page`, etc.) accept `tabId` values directly.

## License

MIT
