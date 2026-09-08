# Store agent skills

Agent skills for working with Store. The `store6` skill provides task routing and a
documentation retrieval helper for Store6 Kotlin Multiplatform projects.

## Development status

The Store6 skill is a development candidate. Its paired Markdown bundle is not yet
available on the public documentation site, so live retrieval cannot succeed yet.
Installation and offline guide listing can be checked independently. Use the docs'
Copy Markdown action for page context until a matching bundle is available.

## Install

Run from your project directory:

```sh
npx skills add matt-ramotar/store-agent-skills
```

Select `store6` and your coding agent. Use project scope and choose Copy for the
installation method. To select an agent explicitly, append `--agent codex`,
`--agent claude-code`, `--agent cursor`, or `--agent github-copilot`.

The helper requires Node.js 22.18 or newer. It uses Node's built-in APIs and needs
HTTPS access to the documentation site for retrieval.

## Use Store6

Read the installed `SKILL.md` and identify the project's actual Store6 dependency
coordinate or full source revision. The helper accepts only identities explicitly
supported by its packaged manifest. It verifies the live bundle and page hashes
before returning documentation, and returns no partial page set on failure.

From the installed skill directory, list guide IDs without network access:

```sh
node scripts/get-docs.mjs --list
```

See the [agent skills guide](https://store.mobilenativefoundation.org/docs/store6/agents/agent-skills)
for invocation, version matching, and retrieval errors.

## Maintain the skill

This repository owns the skill and its tests. The
[documentation repository](https://github.com/matt-ramotar/store-docs) generates the
Markdown corpus. After reviewing a new corpus, explicitly pair the skill with it:

```sh
node scripts/package-store6-skill.mjs --manifest /path/to/store-docs/public/llms/store6-manifest.json
node --test scripts/*.test.mjs
```

Append `--check` to the pairing command to compare manifests without writing. A
docs build does not change an installed skill's manifest. A new pairing requires
validation before it is treated as a supported release; passing helper tests alone
does not establish coding-task success or agent discovery.

## License

Apache-2.0. Each distributed skill includes its license and notices.
