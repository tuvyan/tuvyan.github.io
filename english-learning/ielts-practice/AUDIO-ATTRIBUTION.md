# RC34 audio attribution — staging only

Original IELTS-style scripts: ELOQUVIA Educational Resources. Synthetic narration generated using Kokoro 0.9.4 and hexgrad/Kokoro-82M. Voices: bf_emma, bm_george, af_sarah, am_michael. No claim of IELTS endorsement or human voice actors.

Upstream: https://github.com/hexgrad/kokoro and https://huggingface.co/hexgrad/Kokoro-82M . Apache-2.0 model/software licensing is subject to verification against the exact revision used; individual voice provenance and output distribution rights remain unresolved. Do not interpret this notice as legal clearance.

Release gate: verify upstream license and notices, record model revision and voice provenance, confirm distribution rights, complete browser regression tests, and obtain explicit publication approval. Until then do not merge or deploy recordings.


## RC34.12 licensing audit — 2026-12-25

Official sources reviewed:
- https://github.com/hexgrad/kokoro — Apache-2.0 inference library.
- https://huggingface.co/hexgrad/Kokoro-82M — Apache-2.0 model; developer explicitly welcomes commercial deployment and describes public-domain, permissively licensed and synthetic training audio. See upstream Creative Commons attribution section.
- https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md — lists bf_emma, bm_george, af_sarah and am_michael. Published voice hash prefixes respectively d0a423de, f1bc8122, 49bd364e, 9a443b79; these are upstream reference values, not verified hashes of the files used in our runs.

Evidence supports model deployment but does not independently establish individual voice provenance, underlying provider permissions or explicit output redistribution terms. Exact downloaded model revision and voice hashes remain unverified. Do not infer a prohibition or claim clearance solely from absence of individual documentation. Seek upstream clarification before public MP3 distribution under the project's conservative release policy.

Technical evidence: https://github.com/tuvyan/tuvyan.github.io/actions/runs/51762690745 passed Chromium core playback, L1 scoring, four viewport overflow checks, audio failure status and ten metadata checks. Physical devices, broader scoring and audible fallback remain unverified.

Release gate: retain staging only; no merge or deployment until licensing review and explicit owner approval.
