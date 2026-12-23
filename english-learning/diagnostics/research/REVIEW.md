# ELOQUVIA Research Lab — RC38–RC42 review

**Status:** demo-only review. This release does not recruit participants, authorize research, collect live student responses, or upload files. It is separate from the normal RC37 learner interface.

| Stage | Review scope |
| --- | --- |
| RC38 | Draft consent, adult reviewer gate, voluntary participation and no-data default |
| RC39 | Freeze 72 original RC37 questions: 3 per level × area; 6 levels × 4 areas |
| RC40 | Versioned, pseudonymous response schema; local JSON export, strict validation, deduplication |
| RC41 | Researcher dashboard, synthetic cohort, descriptive results, item analysis, matched change, CSV |
| RC42 | Review protocol, activation checklist, tests, standalone review build |

## Data dictionary (demo schema v1)

- schema, version, bank, form, consent: immutable schema and revision labels. The bank value is the Git blob SHA of the RC37 source. The exact chosen items are frozen in form.js, not dynamically selected from a later bank.
- kind: synthetic or demo; real data are rejected.
- participant: random 128-bit hexadecimal linkage code (synthetic sample uses deterministic fake codes).
- attempt: unique 128-bit hexadecimal code (deterministic in the synthetic sample).
- phase: baseline or followup. The demo requires an earlier code for manually generated follow-up.
- answers: 72 unique known item IDs, with choice in {-1, 0, 1, 2, 3}. -1 = skipped; 0 = keyed answer; 1–3 = author-order distractors, not shuffled display positions. Skips count incorrect. Scores are computed from answers, never trusted as imported fields.
- No names, contacts, device metadata, timestamps, age, demographics, audio, free writing, grades, or IP addresses are included. The adult/consent checkboxes are review gates, not proof of ethics-approved consent. Codes are pseudonymous, not necessarily anonymous.
- No browser storage, trackers, backend or automatic transmission are implemented. A manually downloaded export remains with the downloading person, who must protect or delete it. The review does not imply that the website host has no standard access logging.
- JSON imports validate exact schema/manifest/version, reject unknown/extra fields, reject conflicts and more than one attempt per participant/phase within a dataset kind, and deduplicate identical attempts. The dashboard has separate synthetic and manual-demo filters; both kinds are never pooled.

## Analysis notes

- Fixed-form raw total (0–72) and item-level p = number correct / number of attempts in the selected phase; item-level distractor and skip counts exported.
- By-area/by-level percentage = total correct over all respondent-item opportunities for the subgroup.
- Corrected item-total Pearson correlation uses binary item correct/incorrect versus correct count over the remaining 71 items; reported only if n >= 10 and both variables vary. n >= 10 is a display guard, not a sufficient sample-size recommendation. Flags: p < .20, p > .90, negative corrected r, or n < 10. Flags are editorial review cues.
- Matched change = follow-up minus baseline for participants with both phases. Mean and sample SD, not inference or causal effects. Same form induces possible recall/practice effects. A credible prospective study needs independent sample planning, comparison strategy and treatment of attrition. Synthetic simulation is engineered and cannot validate performance.
- No participant demographics, teacher grading, raw audio, or productive responses are captured. RC37 indicators are not validated CEFR proficiency scores; this form cannot establish a full-language proficiency label.
- No automated validity, reliability, CEFR cut-score calibration, or test-equating claims. Assessment fairness, authoring review and independent comparators are required.

## Prior to any real activation

1. Identify the responsible researcher and institution, research questions, target population, sampling and test administration plan. Seek ethics review/approval as appropriate, including management of teacher–student power relationships.
2. Obtain approved wording for informed consent; adult-only scope is a provisional design choice. Review accessibility and language of the consent information. Set clear participation, withdrawal, retention, destruction, data-sharing and contact arrangements.
3. Review local and cross-border data obligations with the responsible institution. Decide on a private encrypted storage destination, access permissions, incident plan and transfer workflow; do not put response files in the public GitHub repository.
4. Design production data collection separately (consent version + date, eligibility and withdrawal code, server-side schema validation and rate limit, secure researcher access, deletion workflow). No production data type is accepted by this prototype.
5. Plan empirical content validity, construct validity, fairness and comparability; use qualified reviewers, pilot feedback and independent benchmark measures; pre-register analysis and distinguish exploratory findings.
6. Obtain explicit owner approval before linking live research participation to the Learning Hub; update the information sheet, retention and contact notice, and data flow before activation.

References: BERA (2024), Ethical Guidelines for Educational Research, 5th ed.; AERA, APA & NCME (2014), Standards for Educational and Psychological Testing; Council of Europe CEFR global scale. Links are in the protocol tab.
