# Eldfal publiceren — je vault pushen, GitHub bouwt

Deze vault is klaar om als website gepubliceerd te worden via GitHub Pages.
Je pusht gewoon je notities; een GitHub Action haalt Quartz op, past je
config + graph-aanpassing toe, bouwt de site en publiceert hem.

## Belangrijk (gratis plan = publieke repo)
GitHub Pages is op het gratis plan alleen mogelijk vanuit een PUBLIEKE repo.
Alles wat je pusht is dus openbaar leesbaar. Daarom staat in `.gitignore`
dat deze NIET worden meegestuurd: `_inbox/`, `.obsidian/`, `_Index.md`,
`_Te-controleren.md`. Controleer zelf nog je NPC-/Quest-/Sessie-notities op
DM-geheimen voordat je live gaat (een notitie uitsluiten: zet `draft: true`
in de frontmatter).

## Eenmalig opzetten
1. Maak op https://github.com een PUBLIEKE repo, bv. **eldfal**.
2. Open `.quartz-overrides/quartz.config.ts` en zet `baseUrl` op
   `JOUWNAAM.github.io/eldfal` (repo-naam en pad gelijk houden).
3. Push deze vault naar de repo. Makkelijkst zonder terminal:
   - **Obsidian Git plugin** (aanrader): installeer 'm, "Initialize repo",
     koppel de remote en gebruik "Commit-and-sync". Daarna publiceer je
     voortaan met één klik vanuit Obsidian.
   - **of GitHub Desktop**: repo klonen, vault-bestanden erin, Commit + Push.
4. In de repo: Settings -> Pages -> Source = **GitHub Actions**.
5. Tabblad **Actions**: de build draait (~2 min). Daarna staat de site op
   **https://JOUWNAAM.github.io/eldfal/**

## Bijwerken
Nieuwe of gewijzigde notities? Gewoon committen + pushen (of "Commit-and-sync"
in Obsidian Git). De site herbouwt automatisch.

## Wat is wat?
- `.github/workflows/deploy.yml` — de build-/publiceer-Action.
- `.quartz-overrides/` — je Quartz-config, graph-aanpassing (`_`-notities zoals
  `_Verhaal` worden uit de graph verborgen) en de homepage.
- `.gitignore` — houdt grote/privé bestanden uit de publieke repo.

## Let op: OneDrive
Deze vault staat in een OneDrive-map. Git én OneDrive die dezelfde map
synchroniseren kan botsen. Overweeg de vault buiten OneDrive te zetten
(bv. C:\Obsidian\Eldfal) — dat lost ook het eerdere corruptie-probleem op.
