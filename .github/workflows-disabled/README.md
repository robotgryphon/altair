# Disabled workflows

These workflows are intentionally disabled (GitHub only reads `.github/workflows/`).
Only validation (`main.yml` → `_tests.yml`: build + tests) is active.

Disabled: npm / Electron / Tauri / Docker publishing, site and docs deploys,
the experimental release, and the security scans (CodeQL, dependency review,
Scorecard, zizmor).

To re-enable one, move it back with `git mv .github/workflows-disabled/<file> .github/workflows/`.
`main.yml` previously called the `_publish-*`, `_push-docker` and `_deploy-sites` workflows
as jobs (plus release draft/publish and a surge.sh translate deploy); restore those jobs
from git history (`git log -- .github/workflows/main.yml`) when re-enabling publishing.
