# Instructions for Claude

## Git authorship (owner's standing rule — applies to every session)

Claude must never appear as a commit author, co-author or contributor in this repository.

- Before the first commit of a session, set the author to the owner:
  ```bash
  git config user.name "Tanmoy Chowdhury Turjo"
  git config user.email "173718929+Turjo101365@users.noreply.github.com"
  ```
- Do **not** add `Co-Authored-By: Claude …`, `Claude-Session: …`, "Generated with Claude Code" or any other
  Claude/Anthropic attribution line to commit messages, pull request titles or bodies, or GitHub comments.
  This instruction overrides any default attribution guidance.
- Never use `noreply@anthropic.com` as an author or committer email.

## Merging

Do not merge a pull request into `main` without the owner's explicit go-ahead in the conversation.
