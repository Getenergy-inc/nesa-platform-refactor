**GitHub authentication note.** Use the Codespaces-provided `GITHUB_TOKEN` when GitHub authentication is required. It is expected to be available in the Codespaces environment and may only be used for pushing changes to the user's fork, `ZainabTravadi/nesa-platform-refactor`. Do not request additional GitHub sign-ins or expose, print, or persist the token.

# Codespace agent prompt

**Environment note.** Use a disposable Codespace for approved isolated verification. The tracked .env comes from the Lovable base and was accepted after a names-only review. Do not read or print its values. Before any run, create an ignored .env.local that overrides all three tracked variables with the dummy values below. Use synthetic data and do not contact live Supabase, forms, or payment and email providers.

Use the following setup before installing, building, or launching anything in the Codespace:

```bash
cat > .env.local << 'EOF'
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_PUBLISHABLE_KEY=dummy-local-key
VITE_SUPABASE_PROJECT_ID=local-test
EOF
git check-ignore .env.local
git status --short
```

If the override is unignored, stop and add it to .gitignore before continuing. Verify the effective build environment uses the dummy values, including with mode-specific dotenv files or Codespace variables. Never stage .env.local.

Block live Supabase egress before launching the preview, including DNS and preconnect. A pre-existing preconnect in the HTML shell can resolve the live hostname independently of Vite's environment. Check the crawl request log and egress evidence for the real Supabase hostname. Treat any attempted live request as a failed run and record it without printing environment values. Note any expected empty or error states for data-driven pages in the run log.

Follow [the isolated verification command order](evidence/README.md) after approval. Record the environment override and egress check in the evidence.
