# RTL Inspector CI - design notes for the v1 contract

## Engine

- The analysis core is pure and DOM-free: `analyze(text, dirMode)` returns
  chars/paragraphs/runs/levels, and `detectFlags(a)` returns flags. DOM is used only by the
  rendering functions, so extraction into a CLI is clean.
- Bidi work is done by `bidi-js` 1.1.0 (MIT), bundled inline. Its dist declares no Unicode/UCD
  version, which is why reports carry a hash of the bundle body instead of a Unicode version.
- Flags carry title, why, fix, severity and start/end as UTF-16 code-unit indexes. There is no
  rule id and no line/column in the original engine; both are added by this project.
- The original report is Arabic human text only. JSON output is new work, not a port.

## Rules

| Rule | Source | Nature |
| --- | --- | --- |
| RTL001 numbers in RTL context | engine flag, +-8 char lookaround | heuristic, note |
| RTL002 punctuation on a direction boundary | engine flag | heuristic, warning |
| RTL003 PDI without a matching isolate | engine flag | structural, warning |
| RTL004 unclosed isolate | engine flag | structural, warning |
| RTL005 mixed-direction brackets | engine flag | heuristic, warning |
| RTL006 paragraph direction from first strong char | engine flag | file-level diagnostic, never a finding |
| SEC001 invisible bidi controls | new, not in the engine | error |

## Contract

```
rtl-inspector check <paths...> [--format json|text] [--severity note|warning|error]
                                [--mode report|enforce] [--dir auto|rtl|ltr] [--baseline file]
```

Exit codes: 0 clean or findings in report mode, 1 findings at or above threshold in enforce mode,
2 usage, 3 IO or internal error.

A finding carries: rule, severity, line, column (1-based, code points), end_line, end_column,
byte_offset {start,end}, code_point {start,end}, why, paragraph_direction, suppressed.

## Decisions and why

- Contract before code: rule ids, positions, exit codes, JSON schema and determinism were fixed
  first, so the corpus could be frozen against them.
- Baseline and suppression came before any blocking, so adopters can turn the tool on in a repo
  with existing findings without a flag day.
- The Action runs over a bundled runtime with no network fetch. A runtime fetch would make the
  action a network dependency wearing a version tag, and a checksum published in the same
  release vouches for nothing.
- Input scope for v1 is UTF-8 text and Markdown. HTML, JSX and JSON are out.
- CRLF is normalised on a copy with an index map back to the original bytes; a BOM is stripped and
  columns are shifted back. Reports always refer to the original file.
- Markdown fences and inline code spans are excluded from the ordering rules, because reordering a
  code sample does not break prose. SEC001 fires everywhere, including inside code: a hidden
  override character is a security problem wherever it sits.
- SEC001 covers U+202A-U+202E (embeddings and overrides). Isolates U+2066-U+2069 are the
  recommended fix, not a finding; unmatched isolates belong to RTL003 and RTL004.
- RTL006 is reported as a file-level diagnostic, because a paragraph whose direction is taken from
  its first strong character is a fact about the file, not a defect in it.
- JSON uses `rule` for the rule id, and findings carry `code_point` alongside `byte_offset` so a
  consumer can address text without re-decoding it.

## Corpus expectations

Fixtures 01, 02, 03, 04 and 13 are clean. 05 reports RTL001 twice (1:9, 1:31), 06 reports RTL002
at 1:19, 07 RTL003 at 1:8, 08 RTL004 at 1:9, 09 RTL005 at 1:9, 10 RTL006 at 1:1 as a diagnostic.

Fixture 11 (an override character inside a fenced block) proves the fence exclusion: ordering
rules stay quiet, SEC001 reports an error at 4:17. Fixture 12 (the same character in plain text)
reports SEC001 at 1:9. Fixture 14 covers an inline code span.

## Open for v2

- Measurement on real repositories before changing any default to blocking.
- Per-rule thresholds calibrated from that measurement.
- Platform binaries, if the npm package is not enough.
