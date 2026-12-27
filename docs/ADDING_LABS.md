# Adding another lab

This Pages site is intentionally static and has no dependencies.

1. Create a sanitized case study and results under `labs/NNN-short-name/`, using `templates/LAB_TEMPLATE.md`.
2. Add another object to `docs/labs.js`. Copy the structure of an existing entry and assign a unique ID, title, status, categories, tool list, three selected metrics, architecture summary, findings, limitations, and relative repository paths.
3. Keep all data public-safe. Do not include local management addresses, usernames, raw packet captures, screenshots, credentials, keys, or private configuration artifacts.
4. The catalog, topic filters, lab count, detail dialog, and case-study links derive their content from the catalog. Keep the featured hero topology and specific featured lab metrics only if they remain representative; edit `docs/index.html` if a different featured experiment is preferred.
5. Preview with a local static file server, test desktop and mobile layouts, check the links, then commit the changes to the configured Pages source branch.

The repository README is the complete documentation catalog. The Pages site provides a curated visual introduction, not an additional copy of the private notebooks.
