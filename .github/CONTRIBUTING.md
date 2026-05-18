# Contributing

This repository contains proprietary client work built for **RYSKEX**.
It is published publicly for transparency and review, but it is **not**
an open-source project and is **not** open to external contributions.

Issues and pull requests from outside the project team will be closed.
See [`LICENSE`](../LICENSE) for usage terms.

## Local development

Prerequisites: Node.js 20+ and a package manager (`bun` or `npm`).

```bash
bun install      # or: npm install
bun run dev      # start the Vite dev server
bun run build    # type-check and build for production
bun run preview  # preview the production build
```

For team members: branch from `main`, keep changes focused, and ensure
`bun run build` passes before opening a pull request.
