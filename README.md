# html-demo-skill

Public CLI installer for the **HTML Demo** coding-agent skill — show an app working on a web page by drawing it live in HTML instead of recording it.

- Zero external dependencies
- Powered by Bun (`bunx`)
- Installs the complete skill including `SKILL.md`, `agents/`, `demo/`, `references/`, and `scripts/`

## Install

### Global (default)

Installs to `~/.agents/skills/html-demo/`:

```bash
bunx html-demo-skill
```

### Project-specific

Installs to `.agents/skills/html-demo/` in the current directory:

```bash
bunx html-demo-skill --local
```

### Options

| Flag | Description |
| --- | --- |
| `-l, --local` | Install into `.agents/skills/html-demo/` in the current project |
| `-f, --force` | Overwrite an existing installation |
| `-v, --version` | Print the package version |
| `-h, --help` | Print usage information |

Existing installations are protected from accidental overwrites unless `--force` is passed.

Then invoke the skill in your agent:

```text
$html-demo
```

## Package structure

```text
html-demo-skill/
├── package.json
├── README.md
├── bin/
│   └── install.mjs
└── skills/
    └── html-demo/
        ├── SKILL.md
        ├── agents/
        ├── demo/
        ├── references/
        └── scripts/
```

## Test locally without publishing

Pack a tarball with Bun:

```bash
bun pm pack
```

Install from the generated tarball:

```bash
bunx --package=./html-demo-skill-1.0.0.tgz html-demo-skill
```

Or project-locally:

```bash
bunx --package=./html-demo-skill-1.0.0.tgz html-demo-skill --local
```

## Publish to the registry

> **Licensing note:** The original skill identifies its provenance as Fil for Mac (`fil.design/download`). Confirm redistribution rights and choose your preferred license and package name before publishing publicly.

```bash
bun pm pack --dry-run
bun publish --access public
```
