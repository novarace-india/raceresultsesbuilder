# NovaRace RR14 StartList Builder

A browser-based tool for generating start lists and race result configurations for **RaceResult 14 (RR14)** timing software. Designed for running, cycling, and multi-sport racing events.

## What is this tool?

The RR14 StartList Builder helps race organizers prepare their participant data for import into RaceResult 14 software. It takes raw registration data from various sources (Excel, CSV) and transforms it into properly formatted files that RR14 can import directly.

## Key Features

### 1. Multi-Source Data Import
- Upload multiple Excel (.xlsx, .xls) or CSV files simultaneously
- Mix data from different registration platforms (e.g., early bird + late registration)
- Automatic header detection and sheet selection

### 2. Intelligent Column Mapping
- Auto-maps columns to RaceResult 14 fields using synonym matching
- Supports fuzzy matching for partial header matches
- Manual override for any mapping
- Detects common field variations (e.g., "mobile" → CellPhone)

### 3. Data Validation & Cleaning
- Phone number normalization (Indian mobile format)
- Date of birth parsing (multiple formats)
- Gender normalization
- Email validation with typo detection
- Bib number validation and auto-assignment
- Duplicate detection (bibs, chips, name+phone combinations)

### 4. Contest Management
- Assign contest numbers to categories
- Configure chip-timed contests
- Age group configuration with automatic bracket calculation

### 5. Comprehensive Export Options
- **StartList.xlsx** — Main participant import file
- **Contests.lvs** — Contest configuration
- **AdditionalFields.lvs** — Custom fields from your data
- **UserDefinedFields.lvs** — RR14 helper fields
- **Rankings.lvs** — Special rankings for live leaderboards
- **Splits/*.lvs** — Split configurations per contest
- **AgeGroups/*.lvs** — Age group brackets per contest
- **Output Lists** — Pre-configured lists for race day
- **LED Presenter layouts** — Live display configurations
- **Exporters.txt** — SMS/WhatsApp finisher notifications

### 6. Timing Point Management
- Log route checkpoints with GPS coordinates
- Capture location on mobile devices
- Import timing points from splits configuration

### 7. Split Configuration
- Auto-generate splits based on distance and interval
- Manual split editing with drag-and-drop reorder
- Timing point assignment per split

### 8. Direct API Sync
- Push participants directly to RR14 without file download
- Batch processing with configurable batch sizes

## Usage Workflow

### Step 1: Upload Participants
1. Drop or browse for participant files (Excel/CSV)
2. Select the correct sheet and header row for each file
3. Preview data to confirm correct parsing

### Step 2: Map Columns
1. Review auto-mapped columns
2. Adjust any incorrect mappings
3. Mark columns as "Keep as extra" or "Ignore"

### Step 3: Contests & Rules
1. Assign contest numbers to each category
2. Set event date (for age calculation)
3. Configure processing rules (name splitting, phone validation, etc.)

### Step 4: Validation
1. Review errors, warnings, and info messages
2. Fix issues in source files or accept them to proceed
3. Preview processed data

### Step 5: Export StartList
1. Download StartList.xlsx for RR14 import
2. Download Contests.lvs
3. Download AdditionalFields.lvs

### Step 6: Timing Points
1. Log route checkpoints with GPS locations
2. Add descriptions for field teams

### Step 7: Splits & Output Lists
1. Configure splits per contest
2. Set age groups
3. Select output lists to include
4. Download complete RR14 Event Pack (ZIP)

#### Sport Type

Each contest has its own **Sport type** (set on the Contests card): Running,
Cycling, or Fitness. It controls how that contest's splits are configured
and which downstream checks/columns apply:

- **Running / Cycling** — the Splits card shows the distance-based auto-gen
  form (Total distance, Interval, First split at, cycled Timing Points).
  The DSQ Review list flags a leg amber when its average speed exceeds a
  configurable threshold (default 30 km/h for Running, 60 km/h for
  Cycling) — a signal for transport-assisted cheating. Pace/Speed columns
  appear on the Results Upload, Bunch Movement & Pacing, DSQ Review, and
  Final Results lists.
- **Fitness** — the Splits card instead shows a **Stations** list (one
  station name per line, in course order) plus a single **Distance between
  stations** value, generating a Start → station → station → … → Finish
  chain with each station as its own named split and timing point (e.g.
  `Farmer's Carry`). The "Distance label" field is hidden (a Fitness
  contest doesn't have one). Because elapsed time on a station leg is
  mostly exercise rather than running, the leg-speed cheating check and all
  Pace/Speed columns are disabled/hidden for Fitness contests — only the
  missing-split check still applies.

## File Structure

```
RR14_EventPack.zip
├── StartList.xlsx                    # Main participant import
├── Contests.lvs                      # Contest configuration
├── AdditionalFields.lvs              # Custom fields
├── UserDefinedFields.lvs             # RR14 helper fields
├── Rankings.lvs                      # Special rankings
├── Exporters.txt                     # SMS/WhatsApp exporters
├── README.txt                        # Import order guide
├── Splits/
│   └── Splits_[ContestName].lvs      # Split configs per contest
├── AgeGroups/
│   └── AgeGroups_[ContestName].lvs   # Age brackets per contest
├── Templates/
│   ├── Templates_Live_Data_Presenter.lvs
│   ├── Templates_Live_withprogressbar.lvs
│   └── Templates_Top5_Gender.lvs
├── 01-PreRace/
│   ├── List_01_Participant_Statistics.lvs
│   ├── List_01_[Contest]_AgeGroup_Statistics.lvs  # per-bracket counts by RR14 AgeGroup ID
│   ├── List_02_Data_Quality_Check.lvs
│   └── List_03_Master_Startlist.lvs
├── 02-Results/
│   ├── List_13_[Contest]_Final_Results.lvs
│   └── List_Upload_[Contest]_ResultsUpload.lvs
├── 03-Monitoring/
│   ├── List_04_[Contest]_Live_Leaderboard.lvs
│   ├── List_05_[Contest]_Missing_Reads.lvs
│   ├── List_06_[Contest]_Bunch_Pacing.lvs
│   ├── List_07_[Contest]_Raw_Data_Inspection.lvs
│   ├── List_Course_Dashboard.lvs
│   ├── List_Finish_Ticker.lvs
│   ├── List_On_Course.lvs
│   └── List_Status_Review.lvs
├── 04-Podium/
│   ├── List_11_Overall_Podium.lvs
│   ├── List_12_AgeGroup_Podium.lvs
│   └── List_12_[Contest]_AgeGroup_Podium.lvs   # all categories of one contest, one printable list
├── 05-Investigation/
│   └── List_Inv_[Contest]_SplitInvestigation.lvs
├── 06-Exceptions/
│   ├── List_08_DNS.lvs
│   ├── List_09_DNF.lvs
│   └── List_10_DSQ_[Contest].lvs
├── 07-Teams/
│   └── List_14_Team_Corporate_Results.lvs
├── 08-SystemTech/
│   └── List_15_Timing_Point_Read_Stats.lvs
└── Presenters/
    └── Present_Results_[Contest].lvs
```

## RR14 Import Order

Import files in this order to avoid dependency errors:

1. **Contests.lvs** — Main Window → Contests → ⚙ gear → Import
2. **Splits/*.lvs** — Splits & Timing Points → Import
3. **AgeGroups/*.lvs** — Open contest → Age Groups → ⚙ gear → Import
4. **UserDefinedFields.lvs** — User Defined Fields → Import
5. **Rankings.lvs** — Special Rankings → Import
6. **AdditionalFields.lvs** — Additional Fields → ⚙ gear → Import
7. **StartList.xlsx** — Participants → Import → Excel/CSV
8. **Output Lists** — Output Lists → Import
9. **Templates/*.lvs** — Import BEFORE Presenters
10. **Presenters/*.lvs** — Presenter → Import

## Technical Details

- **Single HTML file** — No server required, runs entirely in the browser
- **Client-side processing** — All data stays on your device
- **Dependencies**:
  - [SheetJS](https://sheetjs.com/) for Excel/CSV parsing
  - [JSZip](https://stuk.github.io/jszip/) for ZIP file generation
- **Browser support**: Modern browsers (Chrome, Firefox, Safari, Edge)

## Privacy

**All data stays in your browser. Nothing is uploaded to any server.** The tool works entirely client-side using JavaScript. Your participant data never leaves your device unless you explicitly choose to sync via the RR14 API.

## Version

Current version: **1.2**

## License

© NovaRace India. All rights reserved.
