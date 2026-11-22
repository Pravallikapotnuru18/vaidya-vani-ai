# Vaidya Mithra - Personalised medical assistant

## What will change

- Replace sample report results with real image/PDF analysis, structured lab values, plain-language summaries, cautious abnormal-result explanations, and an occasional re-upload suggestion only when the scan is unclear.
- Add a private health profile and saved report history, with comparisons and charts for values that can be safely compared.
- Add a single ongoing report-aware AI chat, with its messages saved only in this browser, plus Telugu/Hindi/English voice playback and page localization.
- Make the actual analysis, profile, report list, chart labels, and chat follow the selected language. Keep the interface clear that AI output is informational, not a diagnosis; urgent concerns should direct users to a clinician.

## Technical approach

- Keep the existing React/Vite frontend. Use Lovable Cloud for authenticated private health records and server-side AI processing rather than adding a separate Node/Express/MongoDB server.
- Use the Lovable AI Gateway for report interpretation and chat; keep model calls and credentials server-side. Validate uploaded file type/size and report/chat inputs.
- Save the parsed report data needed for history and trends; do not retain the original uploaded file unless needed by the analysis request.
- Store the one chat conversation in browser storage, not in the health-record database. Build the chat with the documented AI Elements components.

## Verification

- Exercise image and PDF upload through analysis, view extracted results and saved history, compare repeat values, and check the chart.
- Test English, Telugu, and Hindi page text, spoken summaries, and chat; verify the one-conversation browser-saving behavior.
- Run the relevant tests, type checks, build, and lint; inspect the preview for mobile and desktop layout and runtime errors.