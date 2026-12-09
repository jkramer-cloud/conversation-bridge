# Conversation Bridge v1.0

Cumulative standalone AAC communication aid. Includes all ten situation banks, guided sentences, picture boards, large and grouped keyboards, personal vocabulary and optional photographs, body map, speech, and message controls from v0.7. Includes seven selectable printable charts, offline shell caching, home-screen manifest and icons, large-message view, optional repeated-choice tap guard and local-voice preference.

## Publish (when ready)

Upload all six files at the root of the GitHub repository `conversation-bridge`: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `README.md`. Enable Settings → Pages → Deploy from a branch → main → / (root). No build command or package manager. Do not publish personal data or photographs. Keep the folder structure flat. For future releases, change the service worker cache version and the matching app readiness check together; reload after the new worker activates.

## iPhone / iPad

Open the published HTTPS site in Safari, choose Share → Add to Home Screen. Open the installed icon while connected. In Settings → Offline & home screen, check readiness. Then switch on Airplane Mode, close and reopen the app; test sentence building, keyboard, personal vocabulary and speech. Device/browser voices differ; some require network or voice downloads. Local voice preference only uses voices that the browser reports as local. Caches and local data may be evicted. Keep paper charts available. A standalone downloaded HTML file can use many core features in a compatible browser but cannot install the service worker.

## Paper charts

Settings → Paper communication charts. The five hospital/family charts are selected by default; add school or dining if wanted. Select all to print seven US Letter pages. Use normal print scaling and portrait orientation. These generic pages do not include any personal data or current messages. A separate pre-rendered PDF is supplied outside the repository package for convenient printing.

## Accessibility

Settings includes text size, tile size, number of choices, image/word options, high contrast, voice, speed, keyboard size and optional repeated-choice tap protection (550 ms across picture/word choices; off by default). `Show message in large text` enlarges the current message for someone to read. Quick requests remain separate from the draft. No messages are persisted across app restart. Personal vocabulary and photos are stored locally, unencrypted, with a 60-entry limit; no sync/backup. No analytics or external assets. Avoid sensitive data on shared devices. No guarantee that speech engines operate locally unless selected and verified.

## Verification and limitations

- Simulated mobile Chromium DOM: typing, Undo, mode switching, large-message view, paper selection and personal data write with mocked storage passed; zero page script errors in that scenario.
- Chromium print-to-PDF: seven selected charts produce exactly seven pages; rendered pages visually reviewed.
- Mock service-worker API test: install manifest files, activation, cached navigation and ignoring unrelated origins passed. Actual HTTPS navigation/service-worker runtime and offline reopen were blocked by this test environment, so they are not verified.
- Not clinically validated; not a substitute for a speech-language pathologist or nurse call button. New or worsening difficulty speaking or understanding should be reported promptly. Confirm the intended communication and consult staff before food, drink or movement. Do not rely solely on the app for urgent needs.
- iPhone/iPad real speech output, installation, cache persistence, and full offline restart require testing on the actual device. Not every possible free-form sentence combination is grammatical; the user can revise with Undo or typing. Real-device accessibility and clinical validation remain outstanding.

## v1.0 release checks and changes

- All 224 menu definitions (including personal placeholder menus) checked for broken destination links; none found. All ten situation-specific Want banks exercised.
- Representative guided paths for scrambled eggs, black coffee, coffee with cream, help sitting up, and left-hip pain description passed exact message checks. Picture-body map, Undo after navigation, Undo after Clear, typing, and draft preservation across situation changes passed.
- Chromium simulated viewport widths of 320, 390, 844 and 768 pixels passed horizontal-overflow checks at the largest text and tile settings. No page-script errors in the test suite. This is not a full accessibility audit.
- Corrected standalone question/picture phrase separation, coffee adjective order, direct pain-location starting text, invalid persisted settings, and nested settings modal behavior. Switching situations now returns to starting choices without discarding the draft. Back changes choices; Undo reverses the last selection. Hospital mode has a concise safety reminder and quick responses remain near the top when scrolling (except maximized keyboard mode).
- Service worker cache identifier updated to v1.0. Actual localhost navigation was blocked by the browser environment, so offline restart is not verified. Test the published app on the intended iPhone before relying on it.

## Quick bedside setup

Choose Hospital & medical, select 4 or 6 choices, and adjust text and key size in Settings. Try the ABC or extra-large grouped letters keyboard. Add optional personal names/photos under My words. Use the hospital call button independently of this app. Ask nursing staff or a speech-language pathologist which access method is appropriate; confirm selections with the patient.
