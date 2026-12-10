# Conversation Bridge — Puente de Comunicación v1.0 ES

Spanish-language companion for the existing Conversation Bridge v1.0 repository. This is an independently implemented Spanish edition based on the English app's core feature set, not a line-for-line translation of every English menu. The existing English files do not need to change.

## Install

1. Extract the ZIP.
2. In the existing GitHub repository `jkramer-cloud/conversation-bridge`, upload the **es** directory with all five files, preserving that folder name. Do not replace the English root files. GitHub's web uploader supports dragging a folder from your file manager; verify the destination paths start with `es/`.
3. Commit the files and let the existing Pages deployment complete. The intended URL is `https://jkramer-cloud.github.io/conversation-bridge/es/`.
4. Open the Spanish page. Its English link goes back to the existing English index and its Volver a PlayForge link goes to `https://jkramer-cloud.github.io/`. The existing English page and PlayForge card remain unchanged; there is no new card or English-to-Spanish link in this package.

## Features

- Ten situation banks: hospital, school, restaurant, home, shopping, social, travel, work, recreation, general.
- Guided sentence builder with Spanish verb conjugation, hierarchical vocabulary, complete phrases, color-coded pictograms and quick responses. Not all free combinations are grammatical.
- Body diagram, pain location/side/quality/intensity and separate quick requests that do not replace a draft.
- ABC, QWERTY, grouped large keys, Spanish accented vowels, ñ, ü, ¿ and ¡, typed suggestions and direct text entry.
- Speech synthesis restricted to Spanish voices, with preference for es-MX and optional local-only voices. If no suitable voice is available, the written message is displayed instead. Actual device voice availability and offline behavior vary.
- Personal names, words, phrases and optional local photos; Spanish preferences/data are separate from the English edition. No conversation drafts stored after restart. No cloud sync, encryption, or analytics. Avoid storing private information on shared devices.
- Seven selectable print sheets; large message, text/tile sizing, high contrast, visual/text modes, optional rapid-tap guard.
- Standalone offline app shell, scoped under `/es/`, with independent service worker and cache. It does not delete the English cache. The English link requires network unless the English version is separately cached.

## Verification

- JS syntax check; 10 situation banks and 111 static menu definitions; all static destinations checked and no unresolved links. The 944 static choices include shared or repeated choices, not 944 unique phrases.
- Simulated Chromium DOM tests with mocked local storage: guided coffee with cream; pain description including side, quality, and intensity; undo; Spanish letters; direct entry; large message; personal word creation; largest text/tile sizes at 320, 390, 844 and 768 px; print output of seven selected pages. No script errors in this scenario.
- Real file navigation was blocked in the test environment. Production HTTPS, real iPhone/iPad speech, accessibility, offline restart, service-worker activation, and device storage persistence have not been verified. Install on the target device and test while connected, then close/reopen in Airplane Mode. Paper sheets can be printed via Ajustes → Tableros para imprimir.
- Spanish vocabulary is intended to be broadly understandable in Latin America. Some regional terms and free combinations may differ. No independent native-speaker or clinical review has been completed. Compared with English v1.0, the underlying menus and pictograms are reauthored, not an exact parity port; stored personal vocabulary is not migrated.
- Not clinically validated or a substitute for a speech-language pathologist, qualified medical interpreter, or nurse call button. Confirm the intended message. Report new/worsening communication difficulties promptly. For urgent needs, alert staff directly. Consult staff before food, drink or movement.
