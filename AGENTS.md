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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All editable site content (contacts, hours, menu, gallery) lives in `src/content/site.ts`; pages read from it so the owner edits one file.
- Gallery images carry an `illustrative` flag; "imagem ilustrativa" notices derive from it, so swapping in real photos needs no page edits.
- Page sections use the `section-pad` utility for vertical spacing and end with the shared `ReserveCta`, so spacing and the closing booking call stay consistent across pages.

- Store owner permissions only in protected user_roles; both server functions and RLS verify access, so signing in alone cannot expose reservations.
- Keep private reservations under the authenticated route layout and use query-backed server reads; this prevents anonymous SSR and public data caches.
- Use PhotoPanel for missing official photographs and nullable media in site content; placeholders must never impersonate actual restaurant imagery.
- Keep contact actions conditional on confirmation flags; unverified numbers remain text, never active booking destinations.
