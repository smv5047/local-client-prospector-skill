# Local Client Prospector

A skill that turns local search into client leads. Works with **Claude** (Claude Code, Claude Skills) and **Codex**.

Find nearby shops, gyms, restaurants, salons, clinics, and local businesses that may need a website or better online presence.

The skill uses assisted web research (web search / web fetch / integrated browser when available), checks whether each business has a real standalone website or only social profiles, scores the opportunity, and returns a lead sheet in chat or CSV-style rows.

## Features

- Local business prospecting
- Website vs social-only checks
- Lead scoring: Hot, Warm, Low, Skip
- Phone, website, social, source, and notes fields
- Chat table or CSV-style output
- Compatible with an integrated spreadsheet skill for XLSX files
- One-command install for both Claude and Codex

## Install

Install for both Claude and Codex (default):

```bash
npx local-client-prospector-skill
```

This installs the skill to:

```bash
~/.claude/skills/local-client-prospector
~/.codex/skills/local-client-prospector
```

Install for only one host:

```bash
npx local-client-prospector-skill --claude
npx local-client-prospector-skill --codex
```

Restart your assistant or start a new session if the skill does not appear immediately.

## Usage

### With Claude

```text
Use the local-client-prospector skill to find gyms and shops within 20 km of Gym Exclusive Casoria, and return the result in chat.
```

Claude will auto-discover the skill from `~/.claude/skills/`. You can also invoke it explicitly with `/local-client-prospector` if your client exposes user-invocable skills as slash commands.

### With Codex

```text
Use $local-client-prospector to find gyms and shops within 20 km of Gym Exclusive Casoria, and return the result in chat.
```

### With a spreadsheet skill

```text
Use local-client-prospector together with the spreadsheets skill to find businesses within 20 km of Casoria that may need a website. Create an XLSX with filters, lead score, phone, website/social links, notes, and top prospects.
```

The skill answers in the same language as the user prompt.

## Compliance

This is an assisted research skill, not a bulk scraper. It asks the assistant to use web tools responsibly, avoid bypassing access controls, and cross-check business details with public sources.
