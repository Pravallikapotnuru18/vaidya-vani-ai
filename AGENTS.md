# Project architecture rules

- Keep account-owned health profiles and parsed reports in Lovable Cloud with owner-scoped access, because medical history must not be shared across accounts.
- Run every AI Gateway prompt in a Cloud Edge Function and use its generated model contracts, because credentials and model payloads must stay server-side.
- Keep the one ongoing assistant conversation in browser storage, separate from account records, because the user chose device-local chat history.
- Never retain uploaded report files after analysis, and present AI explanations as informational rather than diagnoses, because reports contain sensitive health data and require clinician oversight.