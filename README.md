# Local Client Prospector

Codex skill that turns local search into client leads.

Find nearby shops, gyms, restaurants, salons, clinics, and local businesses that may need a website or better online presence.

The skill uses browser-assisted research, checks whether each business has a real standalone website or only social profiles, scores the opportunity, and returns a lead sheet in chat or CSV-style rows.

## Features

- Local business prospecting
- Website vs social-only checks
- Lead scoring: Hot, Warm, Low, Skip
- Phone, website, social, source, and notes fields
- Chat table or CSV-style output
- Works with Codex's integrated spreadsheet skill for XLSX files
- One-command install

## Install

```bash
npx local-client-prospector-skill
```

This installs the skill to:

```bash
~/.codex/skills/local-client-prospector
```

Restart Codex or start a new session if the skill does not appear immediately.

## Usage

```text
Use $local-client-prospector to find gyms and shops within 20 km of Gym Exclusive Casoria, and return the result in chat.
```

With spreadsheets:

```text
Use $local-client-prospector and $spreadsheets to find businesses within 20km of Casoria that may need a website. Create an XLSX with filters, lead score, phone, website/social links, notes, and top prospects.
```

The skill answers in the same language as the user prompt.

## Compliance

This is an assisted research skill, not a bulk scraper. It asks Codex to use the browser responsibly, avoid bypassing access controls, and cross-check business details with public sources.
