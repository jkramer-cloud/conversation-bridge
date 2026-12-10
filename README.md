# Conversation Bridge / Puente de Comunicación v1.1

Complete cumulative bilingual release. Upload all root files and the `es/` folder to the existing `conversation-bridge` repository. Replace matching files; do not delete any unrelated files. Keep GitHub Pages set to main / root. No PlayForge update needed.

- English and Español buttons at the top of both apps. The default English entry remembers the last selected language; explicit English selection overrides that preference. Direct Spanish entry selects Spanish.
- Both language editions retain their own voice choices, accessibility settings, and vocabulary menus. Personal names, words, phrases and photographs share a local browser bank, up to 120 entries. Custom content is not automatically translated. Existing Spanish entries are merged into the existing English storage key, with exact duplicate records removed; old Spanish storage is removed only after the merged data is saved and verified. If migration fails, existing data is retained and a warning is shown. If another tab edits the bank, reload before editing.
- Switching with a nonempty message asks for confirmation before clearing it. Drafts are not persisted or translated. Personal data is unencrypted and browser-local; no sync. Avoid sensitive data on shared devices.
- Both service worker scopes cache both languages and matching offline assets, using the same v1.1 cache. Open the site online after uploading and reload after the new service worker activates. Test both languages in airplane mode on the intended device; installation and voice support differ by device. Older installed copies may need an online refresh. Keep paper charts available.
- This release preserves the two previous standalone implementations, including their communication boards, guided sentence banks, body diagrams, pain scale, keyboard, printing, and speech. Spanish is a separate adaptation, not an identical translation of every English menu. Neither edition is clinically validated. Confirm communication and consult clinical staff for urgent needs, food, drink, or movement.

Published URLs (after deployment):
- https://jkramer-cloud.github.io/conversation-bridge/
- https://jkramer-cloud.github.io/conversation-bridge/es/
