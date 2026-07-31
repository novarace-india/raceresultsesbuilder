# Generic Sport Type for Splits (Running / Cycling / Fitness)

## Problem

The RR14 StartList Builder's splits pipeline (`rr14_startlist_builder.html`) is
running-specific: splits are auto-generated as evenly-spaced distance markers,
split labels are derived from cumulative distance, and downstream lists
(DSQ Review, Master Startlist, Raw Data Inspection, Final Results) assume a
running pace/speed relationship between distance and elapsed time.

The user wants to configure a contest as a **Fitness** event, where the
"course" is a named sequence of exercise stations connected by a fixed-distance
run between each station (e.g. `START → Cognitive Sequence → Dumbbell
Step-Ups → Farmer's Carry → Bear Crawl → Burpees to Plate → Front Carry + Air
Squats → Tyre Flips → Cognitive Recall → FINISH`, 200m between every pair).
This must be one generic mechanism that also covers **Running** and
**Cycling**, selectable per contest, not a hardcoded one-off mode.

## Goals

- Add a per-contest **Sport Type** (`running` | `cycling` | `fitness`) that
  drives splits auto-generation, split naming/labeling, and which downstream
  formatting/checks apply.
- Fitness auto-gen: enter an ordered list of station names + one fixed
  inter-station distance, and get a full Start→…→Finish split chain, the same
  way Running/Cycling already get one from Total/Interval.
- Preserve all existing Running behavior exactly (default sport type,
  identical generated output) — this is additive, not a rewrite.

## Non-goals

- No change to RR14 export codes that haven't been explicitly confirmed by
  the user (`TypeOfSport` stays `255`/`100` for all sport types — see
  Decisions below).
- No per-station variable inter-station distance (one uniform gap value for
  Fitness auto-gen; still editable per-row after generation, same as Running).
- No changes to Age Groups, Timing Point Mapping, Contest CRUD, or any part
  of the pipeline upstream of Step 7 (Splits).

## Data model changes

**`contest` object** gains two fields (both optional, default preserves
today's behavior):

```js
{
  ...,
  sportType: "running",       // "running" | "cycling" | "fitness"
  legSpeedThreshold: 30        // number (km/h) | null; null = leg-speed check disabled
}
```

Defaults on contest creation (`#cAdd`, seed-from-CSV, and the initial
`state.lvs.contests` fallback): `sportType:"running"`, `legSpeedThreshold:30`.

**`split` object shape is unchanged**: `{name, tp, dist, tmin, tmax, tmode,
sport, label, backup, backupOffset}`. For Fitness, `name`/`label`/`tp` are the
station's own text (e.g. `"Farmer's Carry"`) instead of `"Split1"` /
distance-derived text. `dist` remains cumulative meters from Start — the 200m
run between stations is simply each station's distance increment over the
previous split, identical in kind to how Running's `dist` already works.
Legs (`buildSplitsLvs`'s `Legs` array) are derived from consecutive splits
exactly as today; no new "leg" entity is introduced.

## UI changes

### Contests card (top of Step 7)

A **Sport type** dropdown (Running / Cycling / Fitness) is added to the
existing row (Contest / Name / Distance label / Add / Delete), bound to
`curContest().sportType`. This is the single place sport type is set for a
contest.

**Distance label** (`#cDist`, bound to `contest.distLabel`) is hidden
whenever the selected contest's `sportType==="fitness"`, shown for
Running/Cycling exactly as today. No downstream code changes are needed for
this: every consumer of `distLabel` already falls back to `c.name` when it's
empty (`c.distLabel||c.name`, used at ~line 1622 for a list's "Distance"
column and ~line 2697 for exporter-prefix generation) — a Fitness contest
simply keeps `distLabel:""` and those fallbacks apply automatically.

### Splits card ("Splits for X")

The card reads `curContest().sportType` (set on the Contests card above) to
decide which auto-gen form to render below — it is a consumer of sport type,
not where sport type is set:

- **Running / Cycling** (existing form, unchanged fields): Total distance (m),
  Interval (m), First split at (m), Timing points (cycled), Start/Finish TP,
  TimeMin (s). Adds one new field: **Suspicious leg speed (km/h)** bound to
  `contest.legSpeedThreshold`, default `30` for Running, `60` for Cycling.
- **Fitness** (new form): **Stations (in order)** — multi-line textarea, one
  station name per line; **Distance between stations (m)** — single number,
  applied uniformly between every consecutive pair including Start→first
  station and last station→Finish; **Start/Finish TP**; **TimeMin (s)**. No
  leg-speed field is shown (threshold forced to `null`).

`autoGenFitnessSplits(stationNames, gapM, sfTP, tmin)` mirrors
`autoGenSplits`'s shape/return value: builds `Start` (dist 0, sport 255) →
one split per station name (`dist` incrementing by `gapM` each step, `tp`
defaulting to the station's own name, `label` = station name) → `Finish`
(dist = `gapM * (stationNames.length + 1)`). Station names are trimmed;
blank lines are dropped. Duplicate names after trimming are rejected with the
same kind of error `autoGenSplits` already throws for bad input (surfaced via
the existing `alert(err)` catch in `#agGen`'s handler).

**Manual add/insert row defaults** (`#spAdd`, per-row "＋ insert") become
sport-aware: Fitness defaults a new row's `name`/`label`/`tp` to
`"New Station"` (editable) instead of `"SplitN"`/`"CP1"`; Running/Cycling
keep today's defaults unchanged.

**`renumberSplits()` becomes sport-aware.** Today it force-renames every
non-Start/Finish split to `Split1, Split2, …` on drag-reorder — for Fitness
this would destroy station identity on every reorder, so it becomes a no-op
for `sportType==="fitness"` contests. Running/Cycling keep the existing
renumber-on-reorder behavior unchanged.

Validation (`validateContestSplits`) is unchanged: unique names (case
insensitive), first split named "Start", last named "Finish", non-decreasing
distance. This already covers station-name uniqueness for Fitness with no
new code.

## Export / build logic changes

- **`buildSplitsLvs`**: `TypeOfSport` stays `255` (Start) / `100` (everything
  else) for all three sport types — not mapped per sport type, per the user's
  explicit decision not to guess unconfirmed RR14 codes. The no-label
  fallback becomes sport-conditional: Fitness falls back to the split's own
  (station) name (`s.label || (isStart?"Started":isFinish?"Finish":s.name)`);
  Running/Cycling keep today's exact fallback
  (`s.label || (isStart?"Started":isFinish?"Finish":distanceLabelKm(distKm))`)
  unchanged, so a manually-added blank-label Running/Cycling split still
  falls back to a distance label, not its raw `SplitN` name.
- `validateContestSplits`, `splitIdBase`, and the `Legs` computation are
  untouched — already generic over `name`/`dist` and require no changes.

## Downstream list changes

- **`buildDsqLvs`**: the per-leg "suspicious speed" condition uses
  `c.legSpeedThreshold` in place of the hardcoded `30`. When
  `c.legSpeedThreshold` is `null` (Fitness), `suspCond` is forced to `'0=1'`
  (same sentinel the function already uses when there are no eligible legs),
  disabling the amber cheating-flag entirely. The per-leg speed *column* in
  this list is also omitted when the threshold is `null`, since a speed
  number with no threshold to interpret it against is not useful. The
  missing-intermediate-split red-row check (`missingCond`) is unchanged and
  still applies to all sport types.
- **`buildResultsListLvs(c, folder)`** (the "Results Upload for Website"
  list), **`buildBunchMovementLvs(c)`** ("Bunch Movement & Pacing"), and
  **`buildFinalResultsLvs(c)`** (Final Results): the Overall Pace / Overall
  Speed columns (and their red/amber pace-based conditional formatting) are
  omitted for `sportType==="fitness"` contests. Running and Cycling
  contests keep these columns exactly as they are today. Each of these
  three builder functions already receives the `contest` object, so this is
  a conditional field-push keyed on `c.sportType`, not a new parameter.
  (Corrected during implementation planning: earlier drafts of this section
  mis-cited "Master Startlist" and "Raw Data Inspection" — neither of those
  two functions references `[PACE]`/`[SPEED]` at all. The three functions
  above are the verified, grep-confirmed set.)

## Documentation

README.md gains a short "Sport Type" section under Step 7 describing the
three modes and what each one changes (auto-gen form, leg-speed check,
pace/speed columns).

## Error handling

- `autoGenFitnessSplits` throws plain strings (matching `autoGenSplits`'s
  existing convention) for: no stations provided, gap distance not > 0,
  duplicate station names after trimming. Caught by the existing
  `try{...}catch(err){alert(err)}` in the `#agGen` click handler — no new
  error-handling mechanism needed.
- No new validation states beyond what `validateContestSplits` already
  enforces.

## Testing

Manual verification via the local dev server (`node server.js`,
`http://localhost:3000`):
1. Existing Running flow end-to-end (upload → map → contests → validate →
   splits auto-gen → ZIP export) produces byte-identical `Splits/*.lvs` and
   DSQ/Final Results output to before this change, confirming the default
   sport type doesn't regress existing users.
2. New Fitness contest: enter the 8-station sequence from the request with a
   200m gap, generate, confirm the split chain, drag-reorder a station and
   confirm its name survives, export the ZIP and inspect `Splits/*.lvs`
   (station names as `Name`/`Label`) and `DSQ_*.lvs` (no leg-speed column/
   amber logic present).
3. New Cycling contest: confirm the auto-gen form matches Running's, with a
   default 60 km/h leg-speed threshold that's editable.
