# ADBE — Data Sources

## Financial statements

FY16–FY25 income-statement, balance-sheet, and cash-flow figures are from
Adobe's audited annual reports filed with the SEC on Form 10-K. Values in
`financials.json` are in billions of US dollars, rounded to one decimal
place.

| Source filing                 | Covers           | Accession number     |
| ----------------------------- | ---------------- | -------------------- |
| FY25 10-K (filed 15 Jan 2026) | FY23, FY24, FY25 | 0000796343-26-000003 |
| FY22 10-K (filed 17 Jan 2023) | FY20, FY21, FY22 | 0000796343-23-000007 |
| FY19 10-K (filed 25 Jan 2020) | FY17, FY18, FY19 | 0000796343-20-000013 |
| FY17 10-K (filed 22 Jan 2018) | FY16             | 0000796343-18-000015 |

The raw XBRL data was extracted from the SEC EDGAR CompanyFacts API
(`CIK0000796343`). Net income in the revenue chart is GAAP net income as
filed (`NetIncomeLoss`).

### FY26 (preliminary)

FY26 figures are unaudited and come from the Q4 FY26 earnings release
(8-K Exhibit 99.1, filed 9 Dec 2026, accession 0000796343-26-000177), which
reports the full-year income statement and the year-end balance sheet. The
FY26 10-K is expected in January 2027, and the figures should be checked
against it once filed.

The release gives the cash flow statement for Q4 only. Full-year FY26 cash
flow lines are the Q3 FY26 10-Q nine-month year-to-date values (filed
22 Sep 2026, accession 0000796343-26-000156, read from XBRL) plus the Q4
column of the release. The sums reconcile to the release's full-year
operating cash flow ($10.45B) and to the change in the cash balance
($5.43B to $4.73B). Depreciation and stock-based compensation for the
expense chart are summed the same way.

## Segment revenue

Segment revenue in `segments.json` comes from the "Segment Information"
notes in the same four 10-K filings listed above. Adobe's three segments
are Digital Media, Digital Experience (called Digital Marketing through
FY17), and Publishing and Advertising (called Print and Publishing through
FY17). From Q1 FY26 Adobe reports a single reportable segment (XBRL
`NumberOfReportableSegments` = 1 in every FY26 10-Q), so the split ends at
FY25.

## Stock prices

Fiscal year-end closing prices (used for P/E, P/FCF, and PEG in
`financials.json`) are from Yahoo Finance historical data for each fiscal
year-end date. Adobe's fiscal year ends the Friday nearest 30 November.

| FY   | End date    | Close   |
| ---- | ----------- | ------- |
| FY16 | 2 Dec 2016  | $99.73  |
| FY17 | 1 Dec 2017  | $179.52 |
| FY18 | 30 Nov 2018 | $250.89 |
| FY19 | 29 Nov 2019 | $309.53 |
| FY20 | 27 Nov 2020 | $477.03 |
| FY21 | 3 Dec 2021  | $616.53 |
| FY22 | 2 Dec 2022  | $341.53 |
| FY23 | 1 Dec 2023  | $612.47 |
| FY24 | 29 Nov 2024 | $515.93 |
| FY25 | 28 Nov 2025 | $320.13 |
| FY26 | 27 Nov 2026 | $234.79 |

The hero price and the default price for forward ratios is the 9 Dec 2026
close of $208.10 (Yahoo Finance), the day the Q4 FY26 results were released
after the close. The previous close was $220.58.

## FY27 estimates

All FY27E figures come from management guidance in the Q4 FY26 earnings
release rather than consensus, because analyst estimates had not yet been
revised for the new targets.

- Revenue of $28.0B is the midpoint of the $27.90B to $28.10B target. FY27
  is a 53-week year, and the extra week adds about $0.52B to Q1.
- Diluted EPS of $21.35 is the midpoint of GAAP guidance of $21.25 to
  $21.45 (non-GAAP $28.00 to $28.20), on about 365M diluted shares.
- Operating income of $9.94B applies the targeted GAAP operating margin of
  about 35.5% to the revenue midpoint.
- Net income of $7.79B is the EPS midpoint times 365M diluted shares.
- Operating cash flow of $11.0B is the "approximately $11 billion" target.
  Free cash flow of $10.77B subtracts capital expenditures held at the FY26
  level of $0.23B, because Adobe gives no capex guidance and no FY27
  free-cash-flow consensus was available. Free cash flow per share
  ($29.51) divides that by 365M diluted shares.

## Reverse DCF

- Shares outstanding (0.387B): Q4 FY26 weighted-average basic shares, Q4 FY26 earnings release.
- Net cash (-0.145B): $6.09B of debt ($1.35B current plus $4.74B long-term) minus $5.95B of cash, cash equivalents, and short-term investments, Q4 FY26 earnings release balance sheet.
- Starting value: FY27E free cash flow of $10.77B derived from guidance, as described above.
