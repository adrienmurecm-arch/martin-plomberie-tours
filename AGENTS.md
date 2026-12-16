<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Landing page sections live in `src/components/site/`, one component per section, composed in `src/routes/index.tsx`. Why: single-page site navigated by hash anchors.
- Business facts (name, phone, hours, communes, radius) come from `src/lib/site.ts`; never hard-code them in components. Why: one place to swap fictional details for real ones.
- Colours and fonts are tokens in `src/styles.css` (navy = primary, cream = background, copper = accent); components use the tokens and the `copper` / `outlineNavy` button variants. Why: three-colour palette must stay consistent.
- The callback form validates with `src/lib/callback.schema.ts` on both sides and submits through `submitCallbackRequest` (`src/lib/callback.functions.ts`), which inserts into `callback_requests` with the admin client, then calls `notifyOwner`. The table has no public access. Why: visitors must never read submissions.
- Site copy is in French.
