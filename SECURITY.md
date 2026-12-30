# Security policy

We support the latest 1.x release. Report privately through [GitHub security advisories](https://github.com/charter-worlds/boss-fight/security/advisories/new) or email 64996768+mcp-tool-shop@users.noreply.github.com. Include the version and a minimal fictional example. Expect an acknowledgement within seven days.

The bundled lab and CLI run without telemetry, network requests or credentials. No privileged operations. Browser exports use the download dialog. The CLI writes JSON to stdout and diagnostics to stderr. Development installs fetch packages. Use trusted JavaScript for custom rules and opposing policies. Code executes with the host's permissions.

A replay is untrusted data. The supplied readers cap it at 64 KiB, check configuration ranges and legal orders, recompute the encounter, and check every step against the supplied JSON. This establishes internal consistency only. A different valid sequence can be authored by anyone. Never use a file as proof of identity or award eligibility.
