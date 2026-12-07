# RTL Inspector CI

Lint broken bidirectional text in UTF-8 text and Markdown, and fail the build on invisible
bidi controls (Trojan Source, CVE-2021-42574). Ships as a CLI and a GitHub Action.

The checker is deterministic: same input, same report. Every finding carries a rule, a severity
and a position that maps back to the original bytes.

## Rules

| Rule | Severity | What it catches |
| --- | --- | --- |
| RTL001 | note | Latin digits inside RTL context (number direction drift) |
| RTL002 | warning | Punctuation sitting on a direction boundary |
| RTL003 | warning | PDI without a matching isolate |
| RTL004 | warning | Unclosed isolate (missing PDI) |
| RTL005 | warning | Brackets whose contents run the other direction |
| RTL006 | diagnostic | Paragraph direction taken from the first strong character |
| SEC001 | error | Invisible bidi controls U+202A-U+202E |

RTL006 is a file-level diagnostic and never appears as a finding. Ordering rules
(RTL001-RTL005) skip fenced blocks and inline code spans, because reordering a code sample
does not break prose. SEC001 fires everywhere, including inside code: a hidden override
character is a security problem wherever it sits.

## CLI

```bash
node cli.js check <paths...> [--format json|text] [--severity note|warning|error]
                                [--mode report|enforce] [--dir auto|rtl|ltr] [--baseline file]
node cli.js --version [--json]
```

`report` (default) never fails the step. `enforce` exits 1 when findings at or above the
severity threshold exist. Threshold defaults to `error`.

Exit codes: `0` clean, or findings in report mode; `1` findings at or above threshold in
enforce mode; `2` usage error; `3` IO or internal error.

## Action

```yaml
- uses: NumberOneGamer/rtl-inspector-ci@v1
  with:
    paths: docs src        # default: .
    mode: enforce          # default: report
    severity: error        # default: error
    baseline: .rtl-baseline.json
```

The action manifest lives at the repository root, so the reference is the short form. Findings
become annotations with exact ranges, and the job summary carries the table.
Outputs: `total`, `suppressed`, `blocking`. The action runs on a bundled runtime with no
network fetch, so a run is reproducible from the tag.

## Contract

- Input is UTF-8 text and Markdown. A BOM is stripped and CRLF is normalised before analysis;
  positions are mapped back to the original file.
- Positions are 1-based line and column, columns counted in code points. Every finding also
  carries `byte_offset{start,end}` and `code_point{start,end}`.
- The bidi engine is `bidi-js` 1.1.0, pinned and bundled as `engine-shipped.js`; its MIT notice is in
  `THIRD-PARTY-NOTICES.md`. Reports name a hash of the bundle body, so a report can be traced to
  the tables that produced it and a licence-header edit does not change the hash.
- A baseline file lists accepted findings by rule, file and byte offset; baselined findings
  stay in the report marked `suppressed` and never block.

## Corpus

`corpus/inputs` holds 14 fixtures: clean Arabic, isolated mixed text, CRLF, BOM, one fixture per
rule, Trojan Source fenced and plain, mixed line endings, and an inline code span.
`corpus/expected-v1` holds the frozen expected report for each. `corpus/MANIFEST.md` records
each fixture's exact code points.

```bash
node verify.js   # regenerates reports in memory and diffs against corpus/expected-v1
```

## Releasing

1. Land the release commit on `main` and wait for CI to pass.
2. Tag it twice: `git tag -a v1.x.y -m "..."` for the release, and `git tag v1` on the same commit.
3. Push both: `git push origin refs/tags/v1.x.y refs/tags/v1`.
4. Verify on the remote: `git ls-remote --tags origin` must show `v1.x.y^{}` and `v1` at the same
   commit.

`v1` is a moving alias, not an immutable tag. A later release force-moves it
(`git push --force origin refs/tags/v1`) so consumers on `@v1` get fixes; that is deliberate and
must be a conscious step. Never reuse a `v1.x.y` tag. The action manifest must stay at the
repository root, or `uses: owner/repo@v1` stops resolving.

## Licence

Apache License 2.0. See `LICENSE` and `NOTICE`. The bundled bidi-js engine is MIT; its notice is in
`THIRD-PARTY-NOTICES.md`.

## Status

v1 contract frozen. npm package and Action tag are not published yet.
