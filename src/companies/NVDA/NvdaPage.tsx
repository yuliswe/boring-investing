'use client';

import { SoftwareTemplate } from '@/templates/SoftwareTemplate';
import type {
  HeroData,
  FooterData,
  SectionData,
  ReverseDcfData,
} from '@/templates/base';
import { usePriceHero, type PriceConfig } from '@/lib/usePriceHero';
import financials, {
  expenseYears,
  revenueByYear,
  expenseLines,
  cashFlowStatementYears,
  cashFlowStatementLines,
  offBalanceSheetCommitments,
  debtFundedDemand,
  circularOutflowYears,
  circularOutflowLines,
  circularOutflowYearDetails,
  circularFinancingDeals,
  reverseDcfInputs,
} from './data/financials';
import segments from './data/segments';

const navbar = {
  brand: 'Ledger',
  links: [
    { label: 'Companies', href: '/', active: true },
    { label: 'Screens', href: '#' },
    { label: 'Watchlist', href: '#' },
  ],
};

const hero: HeroData = {
  symbol: 'NVDA',
  name: 'NVIDIA Corporation',
  sector: 'Semiconductors',
  tags: ['Mega Cap', 'Dividend'],
  price: '$155.46',
  changePct: -0.44,
  priceNote: 'close, 17 November',
  summary:
    'Designer of GPUs and accelerated computing platforms for AI training and inference, gaming, data center, professional visualization, and autonomous vehicles. NVIDIA designs chips and outsources fabrication to TSMC, earning software-like margins on a hardware business. Founder Jensen Huang resigned as CEO on 11 November 2026 and was reinstated on 22 November while a board investigation continues. NVIDIA filed its Q3 FY27 10-Q late, on 9 December, after finding material weaknesses in internal control, and says export-control fines over certain Taiwan deliveries are reasonably possible and could be material.',
};

const priceConfig: PriceConfig = {
  symbol: 'NVDA',
  defaultPrice: 155.46,
  currency: '$',
  referenceClose: 156.14,
};

const pctFormat = { suffix: '%', decimals: 1 };

function toShareOfRevenue(values: (number | null)[]): (number | null)[] {
  return values.map((v, i) =>
    v !== null && revenueByYear[i]
      ? +((v / revenueByYear[i]) * 100).toFixed(1)
      : null
  );
}

function buildExpensesSection(): SectionData {
  const linePcts = expenseLines.map(l => toShareOfRevenue(l.values));
  const totalPct = linePcts[0].map((_, i) => {
    const vals = linePcts.map(lp => lp[i]);
    return vals.every(v => v !== null)
      ? +vals.reduce((sum, v) => sum + (v as number), 0).toFixed(1)
      : null;
  });
  return {
    rank: 500,
    id: 'expenses',
    title: 'Cost Analysis',
    kicker:
      'Each line of the income statement as a share of revenue, using the categories NVIDIA reports in its filings.',
    kind: 'multi',
    years: expenseYears,
    mode: 'share',
    invert: true,
    baseLabel: '0%',
    warning:
      'FY23 includes a $1.35B acquisition termination charge from the cancelled Arm Holdings deal. FY19 and FY23 income taxes are negative (tax benefits) due to TCJA transition effects and deferred tax asset revaluations.',
    series: [
      {
        label: 'Total',
        desc: 'Sum of all expense lines below.\nShown as a percentage of total revenue.',
        values: totalPct,
        format: pctFormat,
        total: true,
      },
      ...expenseLines.map((l, li) => ({
        label: l.label,
        desc: l.desc + '\nShown as a percentage of total revenue.',
        values: linePcts[li],
        format: pctFormat,
      })),
    ],
    chartNote:
      "Shares of revenue from the filed income statement. Stock-based compensation is embedded within cost of revenue, R&D, and SGA in NVIDIA's GAAP filings. Deltas are additive (pp); lower is better on every line, so a fall shows green.",
  };
}

const billionFormat = { prefix: '$', suffix: 'B', decimals: 2 };

function buildCashFlowStatementSection(): SectionData {
  return {
    rank: 560,
    id: 'cashflow-statement',
    title: 'Cash Flow',
    kicker:
      'The three sections of the cash flow statement plus free cash flow, in billions. Net cash flow is the net change in cash for the year.',
    kind: 'multi',
    years: cashFlowStatementYears,
    mode: 'absolute',
    guidanceCount: 1,
    series: cashFlowStatementLines.map(l => ({
      ...l,
      format: billionFormat,
      ...(l.label === 'Net cash flow' && { bold: true }),
    })),
    chartNote:
      'FY21 investing cash flow reflects the $7B Mellanox acquisition. FY23 investing was positive due to net sales of short-term investments. Operating cash flow surged from FY24 onward as AI accelerator demand drove record earnings.',
  };
}

const investingLine = cashFlowStatementLines.find(
  l => l.label === 'Investing activities'
)!;
const forwardThirdPartyDebt = circularOutflowLines
  .find(l => l.label === 'Third-party debt')!
  .values.at(-1)!;
const forwardEquityStakes = circularOutflowLines
  .find(l => l.label === 'Equity stakes')!
  .values.at(-1)!;
const forwardDeduction = forwardEquityStakes + forwardThirdPartyDebt;

function circularDeduction(year: string): number | null {
  const i = cashFlowStatementYears.indexOf(year);
  if (i === -1) return null;
  return investingLine.values[i] === null
    ? forwardDeduction
    : -investingLine.values[i]!;
}

function adjustedEarningsRatio(year: string): number | null {
  const deduction = circularDeduction(year);
  const netIncome = financials.revenue.find(r => r.year === year)?.netIncome;
  if (deduction === null || !netIncome) return null;
  return (netIncome - deduction) / netIncome;
}

function buildRevenueMinusInvestingSection(): SectionData {
  const years = cashFlowStatementYears;
  const forward = financials.revenue.find(r => r.year === 'FY27E')!;
  const billions = (v: number) => `$${v.toFixed(2)}B`;
  const forwardMath = [
    `FY27E has no investing cash flow estimate, so it subtracts the ${billions(forwardEquityStakes)} of equity investments NVIDIA has made or committed to make in FY27 and the ${billions(forwardThirdPartyDebt)} of third-party debt that customers raised in FY27 to buy NVIDIA hardware, a total of ${billions(forwardDeduction)}.`,
    `Adjusted revenue = ${billions(forward.revenue)} consensus revenue − ${billions(forwardDeduction)} = ${billions(forward.revenue - forwardDeduction)}.`,
    `Adjusted net income = ${billions(forward.netIncome!)} consensus net income − ${billions(forwardDeduction)} = ${billions(forward.netIncome! - forwardDeduction)}.`,
  ].join('\n');
  const reported = (field: 'revenue' | 'netIncome') =>
    years.map(year => financials.revenue.find(r => r.year === year)![field]!);
  const adjusted = (field: 'revenue' | 'netIncome') =>
    years.map(year => {
      const income = financials.revenue.find(r => r.year === year)![field]!;
      return +(income - circularDeduction(year)!).toFixed(2);
    });
  return {
    rank: 375,
    id: 'revenue-minus-investing',
    title: 'Revenue Minus Investment Activities',
    kicker:
      'Revenue and net income after treating the cash NVIDIA spends on investing activities as circular financing, on the view that some of that money returns as revenue when the companies it funds buy NVIDIA chips.',
    kind: 'multi',
    years,
    mode: 'absolute',
    guidanceCount: 1,
    guidanceDesc: forwardMath,
    series: [
      {
        label: 'Revenue',
        desc: 'Revenue as reported. FY27E is the consensus estimate.',
        values: reported('revenue'),
        format: billionFormat,
      },
      {
        label: 'Adjusted revenue',
        desc: 'Revenue minus the net cash used in investing activities from the cash flow statement.',
        values: adjusted('revenue'),
        format: billionFormat,
        bold: true,
      },
      {
        label: 'Net income',
        desc: 'Net income as reported. FY27E is the consensus estimate.',
        values: reported('netIncome'),
        format: billionFormat,
      },
      {
        label: 'Adjusted net income',
        desc: 'Net income minus the net cash used in investing activities from the cash flow statement. FY27E uses consensus net income.',
        values: adjusted('netIncome'),
        format: billionFormat,
        bold: true,
      },
    ],
    chartNote:
      'Investing activities are a net outflow in every year except FY23, when NVIDIA sold more marketable securities than it bought, so FY23 adjusted figures sit above reported ones. The net investing figure is a deliberately broad proxy, because it also includes capital expenditures, acquisitions, and purchases of marketable debt securities, none of which funds customers. FY27E has no investing estimate, so it instead subtracts the equity investments NVIDIA made in the first nine months of FY27 or has committed to make in the rest of it, and the third-party debt customers raised in FY27 to buy NVIDIA hardware, through November 18, 2026. The rest of the FY27 off-balance-sheet commitments is left out, because supply purchases become cost of revenue and are already reflected in consensus operating income, and the capital expenditures and cloud services pay for NVIDIA’s own operations rather than funding customers.',
  };
}

const circularTotals = circularOutflowYears.map(
  (_, i) =>
    +circularOutflowLines.reduce((sum, l) => sum + l.values[i], 0).toFixed(3)
);

function buildRevenueExcludingCircularSection(): SectionData {
  const revenues = circularOutflowYears.map(
    year => financials.revenue.find(r => r.year === year)!.revenue
  );
  const excluding = revenues.map((r, i) => +(r - circularTotals[i]).toFixed(2));
  const netIncomes = circularOutflowYears.map(
    year => financials.revenue.find(r => r.year === year)!.netIncome!
  );
  const netExcluding = netIncomes.map(
    (n, i) => +(n - circularTotals[i]).toFixed(2)
  );
  const yearNotes = Object.fromEntries(
    circularOutflowYears.map((year, i) => [
      year,
      [
        `Revenue $${revenues[i].toFixed(2)}B − circular financing and third-party debt $${circularTotals[i].toFixed(2)}B = $${excluding[i].toFixed(2)}B, or ${((excluding[i] / revenues[i]) * 100).toFixed(1)}% of reported revenue.`,
        `Net income $${netIncomes[i].toFixed(2)}B − $${circularTotals[i].toFixed(2)}B = $${netExcluding[i].toFixed(2)}B.`,
        'The Circular Financing and Third-Party Debt Financing chart shows what the deduction includes.',
      ].join('\n'),
    ])
  );
  return {
    rank: 380,
    id: 'revenue-excluding-circular-financing',
    title: 'Revenue Excluding Circular Financing',
    kicker:
      'Revenue after subtracting the cash NVIDIA sends to potential GPU buyers through equity stakes, acquisitions, license payments, and corporate bond purchases, and the debt lenders provide to customers to buy NVIDIA hardware, on the view that all of it returns as NVIDIA revenue.',
    kind: 'multi',
    years: circularOutflowYears,
    mode: 'absolute',
    guidanceCount: 1,
    yearNotes,
    series: [
      {
        label: 'Revenue',
        desc: 'Revenue as reported. FY27E is the consensus estimate.',
        values: revenues,
        format: billionFormat,
      },
      {
        label: 'Revenue excluding circular financing',
        desc: 'Revenue minus the yearly total in the Circular Financing and Third-Party Debt Financing chart.',
        values: excluding,
        format: billionFormat,
        bold: true,
      },
      {
        label: 'Net income',
        desc: 'Net income as reported. FY27E is the consensus estimate.',
        values: netIncomes,
        format: billionFormat,
      },
      {
        label: 'Net income excluding circular financing',
        desc: 'Net income minus the same yearly total, which treats every dollar of circular financing and third-party debt as a rebate that comes out of profit in full.',
        values: netExcluding,
        format: billionFormat,
        bold: true,
      },
    ],
    chartNote:
      'The deduction counts third-party debt at facility size, and FY27E counts equity investments and debt signed through December 8, 2026, so revenue excluding circular financing is a conservative floor. FY21 is low mostly because of the Mellanox acquisition, whose revenue NVIDIA consolidated after the deal. Click a year to see the subtraction.',
  };
}

function buildCircularFinancingSection(): SectionData {
  const totals = circularTotals;
  const yearNotes = Object.fromEntries(
    circularOutflowYears.map((year, i) => {
      const revenue = financials.revenue.find(r => r.year === year)!.revenue;
      const parts = circularOutflowLines
        .filter(l => l.values[i] > 0)
        .map(l => `${l.label} $${l.values[i].toFixed(2)}B`);
      return [
        year,
        [
          `${parts.join(' + ')} = $${totals[i].toFixed(2)}B.`,
          `That is ${((totals[i] / revenue) * 100).toFixed(1)}% of ${year} revenue of $${revenue.toFixed(2)}B.`,
          circularOutflowYearDetails[year],
        ].join('\n'),
      ];
    })
  );
  return {
    rank: 580,
    id: 'circular-financing',
    title: 'Circular Financing and Third-Party Debt Financing',
    kicker:
      'Cash NVIDIA sends to third parties that can buy NVIDIA GPUs, through equity stakes, acquisitions, license payments, and corporate bond purchases, plus debt that lenders provide to customers to buy NVIDIA chips. Treasury and agency bonds, capital expenditures, and supplier payments are excluded, because that money does not reach potential customers.',
    kind: 'multi',
    years: circularOutflowYears,
    mode: 'absolute',
    guidanceCount: 1,
    yearNotes,
    series: [
      {
        label: 'Total',
        desc: 'Sum of the equity stakes, acquisitions, license payments, corporate bonds, and third-party debt below.',
        values: totals,
        format: billionFormat,
        bold: true,
      },
      ...circularOutflowLines.map(l => ({ ...l, format: billionFormat })),
    ],
    chartNote:
      'NVIDIA’s outflows are gross cash paid, before any proceeds from selling stakes, and no loans to customers or guarantee payouts appear in the filings. Third-party debt counts GPU-backed loans and the corporate debt of AI clouds and AI labs at facility size, and excludes data center construction debt and hyperscaler bonds. Corporate bonds count the yearly increase in holdings, because the filings do not split purchases between corporate and government bonds. Click a year to see what it includes and its share of revenue.',
  };
}

const nvdaSections: SectionData[] = [
  buildExpensesSection(),
  buildCashFlowStatementSection(),
  buildRevenueMinusInvestingSection(),
  buildCircularFinancingSection(),
  {
    rank: 585,
    id: 'circular-financing-deals',
    title: 'Circular Financing Deals',
    kicker:
      'The deals behind the equity stakes, acquisitions, and license payments in the chart above, from FY21 through FY27E. NVIDIA’s filings report only totals, so the named deals come from company announcements and press reports.',
    kind: 'table',
    firstColumn: 'Counterparty',
    columns: circularFinancingDeals.columns,
    rows: circularFinancingDeals.rows,
    tableNote:
      'The counted rows add up to the chart’s equity, acquisition, and Groq lines across FY21–FY27E. Amounts the filings report but no named deal explains appear as unattributed rows, and their range follows the disputed xAI amount. FY27 includes commitments for the rest of the year. Rows marked not counted are public stakes that the filings mix with debt securities, deals that have not closed, letters of intent, and options. “GPU buyer?” records whether the counterparty buys or rents NVIDIA hardware.',
  },
  buildRevenueExcludingCircularSection(),
  {
    rank: 570,
    id: 'off-balance-sheet',
    title: 'Off-Balance-Sheet Commitments',
    kicker: `Contractual commitments and guarantees not yet recognized as liabilities, as of ${offBalanceSheetCommitments.asOf}. Supply commitments rose from $279B to $390B in one quarter, signed data center leases tripled to $74B, and guarantees reached $118B, most of them for an OpenAI data center in Ohio.`,
    kind: 'table',
    firstColumn: 'Category',
    columns: offBalanceSheetCommitments.columns,
    rows: offBalanceSheetCommitments.rows,
    tableNote:
      'FY27 is the remainder of the fiscal year after October 25, 2026. The first five rows make up the $518B the filing reports as total commitments, and the neocloud agreements are reported separately as $32B of additional commitments. Guarantee amounts are maximum exposures without a payment schedule, so the FY columns of the total exclude them; NVIDIA says it has made no guarantee payments. Figures come from the CFO commentary filed with the Q3 FY27 earnings release, because the 10-Q had not been filed yet.',
  },
  {
    rank: 575,
    id: 'debt-funded-demand',
    title: 'Debt-Funded Demand',
    kicker:
      'Debt that customers have raised, or are raising, to buy NVIDIA hardware, from FY24 through December 8, 2026. NVIDIA does not guarantee any of it, so it is not a liability, but it shows how much demand depends on credit markets staying open.',
    kind: 'table',
    firstColumn: 'Borrower',
    columns: debtFundedDemand.columns,
    rows: debtFundedDemand.rows,
    tableNote:
      'The table counts GPU-backed loans and the corporate debt of AI clouds and AI labs at facility size, which matches the third-party debt line in the chart below. Data center construction debt, such as Stargate sites and Meta’s Hyperion, and hyperscaler bonds, such as Oracle’s, are excluded because the tenant or issuer buys GPUs separately. NVIDIA links are shown only where verified. The list names deals of about $0.2B and up, groups smaller GPU loans in one row, and is not exhaustive. NVIDIA’s exposure here is to its equity stakes and to future revenue, not to the lenders.',
  },
  {
    rank: 400,
    id: 'revenue',
    title: 'Revenue Streams',
    kicker:
      'Revenue by market platform in billions. Data Center has grown from 12% of revenue in FY17 to 90% in FY26, driven by AI accelerator demand.',
    kind: 'multi',
    mode: 'absolute',
    years: segments.segments.map(s => s.year),
    series: [
      {
        label: 'Total revenue',
        desc: 'Sum of all five market platforms.',
        values: segments.segments.map(
          s =>
            +(
              s.dataCenter +
              s.gaming +
              s.proViz +
              s.automotive +
              s.oem
            ).toFixed(2)
        ),
        format: { prefix: '$', suffix: 'B', decimals: 2 },
        total: true,
      },
      {
        label: 'Data Center',
        desc: 'GPU accelerators, networking (InfiniBand, Ethernet), and DPUs for AI training, inference, and high-performance computing in cloud and enterprise data centers.',
        values: segments.segments.map(s => s.dataCenter),
        format: { prefix: '$', suffix: 'B', decimals: 2 },
      },
      {
        label: 'Gaming',
        desc: 'GeForce GPUs for PC gaming, GeForce NOW cloud gaming service, and console SoCs.',
        values: segments.segments.map(s => s.gaming),
        format: { prefix: '$', suffix: 'B', decimals: 2 },
      },
      {
        label: 'Professional Visualization',
        desc: 'Quadro and RTX GPUs for professional design, simulation, and digital content creation workstations.',
        values: segments.segments.map(s => s.proViz),
        format: { prefix: '$', suffix: 'B', decimals: 2 },
      },
      {
        label: 'Automotive',
        desc: 'DRIVE platform for autonomous vehicles, cockpit infotainment, and AI-powered mapping.',
        values: segments.segments.map(s => s.automotive),
        format: { prefix: '$', suffix: 'B', decimals: 2 },
      },
      {
        label: 'OEM & Other',
        desc: 'OEM desktop and notebook GPU sales, cryptocurrency mining processors, and intellectual property licensing.',
        values: segments.segments.map(s => s.oem),
        format: { prefix: '$', suffix: 'B', decimals: 2 },
      },
    ],
    chartNote:
      "Data Center revenue accelerated sharply from FY24 onward as hyperscale cloud providers adopted NVIDIA's H100 and subsequent GPU architectures for AI workloads. Gaming revenue dipped in FY23 due to post-COVID normalization and crypto inventory overhang.",
  },
  {
    rank: 600,
    id: 'filings',
    title: 'Filings',
    kicker: 'Everything filed in the last twelve months, newest first.',
    kind: 'rows',
    entries: [
      {
        kind: '10-Q',
        note: 'Quarterly report, thirteen weeks to 25 October, filed late',
        date: 'Dec 9 2026',
      },
      {
        kind: '8-K',
        note: 'Jensen Huang’s salary cut to $1 through FY28; retention awards for other executives',
        date: 'Dec 9 2026',
      },
      {
        kind: 'NT 10-Q',
        note: 'Late filing notice for the Q3 FY27 10-Q, citing a board investigation and material weaknesses in internal control',
        date: 'Dec 4 2026',
      },
      {
        kind: '8-K',
        note: 'Jensen Huang reinstated as President and CEO',
        date: 'Nov 23 2026',
      },
      {
        kind: '8-K',
        note: 'Q3 FY27 results, thirteen weeks to 25 October',
        date: 'Nov 17 2026',
      },
      {
        kind: '8-K',
        note: 'Resignation of Jensen Huang as CEO; Colette Kress named interim CEO',
        date: 'Nov 11 2026',
      },
      {
        kind: '10-Q',
        note: 'Quarterly report, thirteen weeks to 27 July',
        date: 'Aug 27 2026',
      },
      {
        kind: '10-Q',
        note: 'Quarterly report, thirteen weeks to 27 April',
        date: 'May 28 2026',
      },
      {
        kind: '10-K',
        note: 'Annual report for fiscal year 2026',
        date: 'Feb 25 2026',
      },
      {
        kind: '10-Q',
        note: 'Quarterly report, thirteen weeks to 26 October',
        date: 'Nov 20 2025',
      },
    ],
  },
];

const footer: FooterData = {
  links: [
    {
      label: 'Investor Relations',
      href: 'https://investor.nvidia.com/',
    },
    {
      label: 'Annual Reports',
      href: 'https://investor.nvidia.com/financial-info/financial-reports/default.aspx',
    },
  ],
  externalLinks: [
    {
      label: 'SEC EDGAR',
      href: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001045810',
    },
    {
      label: 'Yahoo Finance',
      href: 'https://finance.yahoo.com/quote/NVDA/',
    },
  ],
};

function fcfScenarios() {
  const fcf = cashFlowStatementLines.find(l => l.label === 'Free cash flow')!;
  const debt = circularOutflowLines.find(l => l.label === 'Third-party debt')!;
  const at = (year: string) => {
    const reported = fcf.values[cashFlowStatementYears.indexOf(year)]!;
    const i = circularOutflowYears.indexOf(year);
    const ownOutflows = circularTotals[i] - debt.values[i];
    return [reported, reported - ownOutflows, reported - circularTotals[i]];
  };
  return {
    labels: [
      'Reported FCF',
      'FCF excluding circular financing',
      'FCF excluding circular financing and debt',
    ],
    actual: at('FY26'),
    forward: at('FY27E'),
  };
}

function buildReverseDcf(): ReverseDcfData {
  const { labels, actual, forward } = fcfScenarios();
  const phrases = [
    'on reported free cash flow',
    'after removing circular financing',
    'after also removing third-party debt',
  ];
  const columns = ['Reported', 'Excl. circular', 'Excl. circular + debt'];
  return {
    ...reverseDcfInputs,
    companyName: 'NVIDIA',
    actualYear: 'FY26',
    forwardYear: 'FY27E',
    paths: labels
      .map((label, s) => ({
        label,
        column: columns[s],
        phrase: phrases[s],
        actual: +actual[s].toFixed(2),
        forward: forward[s],
      }))
      .filter(p => p.forward > 0),
    startNote: 'FY27E consensus free cash flow',
    actualNote: `Actual FY26 free cash flow: $${actual[0].toFixed(2)}B reported, $${actual[1].toFixed(2)}B after removing NVIDIA’s circular outflows, and $${actual[2].toFixed(2)}B after also removing third-party debt.`,
    forwardNote: `Consensus FY27E free cash flow of $${forward[0].toFixed(2)}B, minus $${(forward[0] - forward[1]).toFixed(2)}B of NVIDIA’s circular outflows and $${(forward[1] - forward[2]).toFixed(2)}B of third-party debt for the stricter paths.${forward[2] > 0 ? '' : ` That leaves $${forward[2].toFixed(2)}B after removing both, so no growth rate can justify the price on that basis and the path is not shown.`}`,
    impliedNoteSuffix:
      'Whichever starting point you use, the price requires roughly the same cash flow a decade out.',
    assumptionNote:
      'NVIDIA’s equity stakes are given no value, consistent with treating them as circular financing.',
  };
}

const reverseDcf = buildReverseDcf();

const EPS_EST = 9.65;
const FCF_PER_SHARE_EST = 7.41;
const PRIOR_EPS = 4.9;

const metricYears = financials.revenue.map(r => r.year);
const dilutedEps = financials.keyMetrics.find(m => m.label === 'Diluted EPS')!;
const historicalPe = financials.criticalMetrics.find(
  m => m.label === 'P/E ratio'
)!;
const forwardRatio = adjustedEarningsRatio('FY27E')!;
const forwardNetIncome = financials.revenue.find(
  r => r.year === 'FY27E'
)!.netIncome!;
const adjustedEpsEst = EPS_EST * forwardRatio;
const negativeAdjustedNote =
  'Not meaningful, because adjusted net income was negative after the deduction.';

const stressedEpsScenario = {
  label: 'Stress test',
  desc: 'Diluted EPS after subtracting the same circular-financing deduction as adjusted revenue from net income. FY21–FY26 deduct the net cash used in investing activities, and FY27E deducts the equity investments made or committed in FY27 and the third-party debt customers raised in FY27 to buy NVIDIA hardware.',
  values: metricYears.map((year, i) => {
    const ratio = adjustedEarningsRatio(year);
    const eps = dilutedEps.values[i];
    return ratio === null || eps === null ? null : +(eps * ratio).toFixed(2);
  }),
};

const dilutedEpsWithStressTest = {
  ...dilutedEps,
  yearNotes: {
    ...dilutedEps.yearNotes,
    FY27E:
      `${dilutedEps.yearNotes?.FY27E ?? ''} The stress test EPS is $${EPS_EST} × adjusted net income of $${(forwardNetIncome - forwardDeduction).toFixed(2)}B ÷ consensus net income of $${forwardNetIncome.toFixed(2)}B = $${adjustedEpsEst.toFixed(2)}.`.trim(),
  },
  scenario: stressedEpsScenario,
};

const fcfLine = cashFlowStatementLines.find(l => l.label === 'Free cash flow')!;
const operatingLine = cashFlowStatementLines.find(
  l => l.label === 'Operating activities'
)!;
const fcfPerShare = financials.keyMetrics.find(
  m => m.label === 'Free cash flow per share'
)!;

// Reported years subtract net investing cash flow from operating cash flow, so
// capex, which FCF already deducts, is not counted twice.
function stressedFcf(year: string): number | null {
  const i = cashFlowStatementYears.indexOf(year);
  if (i === -1) return null;
  const investing = investingLine.values[i];
  return investing === null
    ? fcfLine.values[i]! - forwardDeduction
    : operatingLine.values[i]! + investing;
}

const forwardStressedFcf = stressedFcf('FY27E')!;
const forwardFcf = fcfLine.values[cashFlowStatementYears.indexOf('FY27E')]!;

const fcfPerShareWithStressTest = {
  ...fcfPerShare,
  yearNotes: {
    ...fcfPerShare.yearNotes,
    FY27E:
      `${fcfPerShare.yearNotes?.FY27E ?? ''} The stress test FCF is consensus FCF of $${forwardFcf.toFixed(2)}B minus the $${forwardDeduction.toFixed(2)}B circular deduction, or $${forwardStressedFcf.toFixed(2)}B.`.trim(),
  },
  scenario: {
    label: 'Stress test',
    desc: 'Free cash flow after the same circular-financing deduction as adjusted revenue, per diluted share. FY21–FY26 take operating cash flow plus net investing cash flow, which removes every investing outflow without counting capital expenditures twice. FY27E subtracts the equity investments made or committed in FY27 and the third-party debt customers raised in FY27 to buy NVIDIA hardware from consensus free cash flow.',
    values: metricYears.map((year, i) => {
      const stressed = stressedFcf(year);
      const fcf = fcfLine.values[cashFlowStatementYears.indexOf(year)];
      const perShare = fcfPerShare.values[i];
      return stressed === null || !fcf || perShare === null
        ? null
        : +((perShare * stressed) / fcf).toFixed(2);
    }),
  },
};

const historicalPfcf = financials.criticalMetrics.find(
  m => m.label === 'P/FCF ratio'
)!;
const negativeStressedFcfNote =
  'Not meaningful, because free cash flow was negative after the deduction.';

function buildStressedPfcf(price: number) {
  const stressedPerShare = fcfPerShareWithStressTest.scenario.values;
  const values = metricYears.map((year, i) => {
    const stressed = stressedFcf(year);
    const fcf = fcfLine.values[cashFlowStatementYears.indexOf(year)];
    const pfcf = historicalPfcf.values[i];
    if (stressed === null || !fcf || pfcf === null || stressed <= 0)
      return null;
    return +((pfcf * fcf) / stressed).toFixed(1);
  });
  const forward = stressedPerShare.at(-1)!;
  values[values.length - 1] =
    forward > 0 ? +(price / forward).toFixed(1) : null;
  const notMeaningful = metricYears.filter(year => {
    const stressed = stressedFcf(year);
    return stressed !== null && stressed <= 0;
  });
  return {
    notes: Object.fromEntries(
      notMeaningful.map(y => [y, `Stress test: ${negativeStressedFcfNote}`])
    ),
    forwardNote:
      forward > 0
        ? ` The stress test P/FCF of ${values.at(-1)} divides the same price by stress test FCF per share of $${forward.toFixed(2)}.`
        : ` The stress test P/FCF is not meaningful, because stress test FCF of $${forwardStressedFcf.toFixed(2)}B is negative.`,
    scenario: {
      label: 'Stress test',
      desc: 'Price divided by the stress test FCF per share on the free cash flow per share chart. Reported years keep their fiscal year-end price.',
      values,
    },
  };
}

function buildAdjustedPeScenario(price: number) {
  const values = metricYears.map((year, i) => {
    const ratio = adjustedEarningsRatio(year);
    const pe = historicalPe.values[i];
    if (ratio === null || pe === null || ratio <= 0) return null;
    return +(pe / ratio).toFixed(1);
  });
  values[values.length - 1] = +(price / adjustedEpsEst).toFixed(1);
  return {
    label: 'Stress test',
    desc: 'Price divided by the stress test EPS on the Diluted EPS chart, which removes the same circular-financing deduction as adjusted revenue. Reported years keep their fiscal year-end price.',
    values,
  };
}

function buildDynamicFinancials(price: number) {
  const pe = +(price / EPS_EST).toFixed(1);
  const pfcf = +(price / FCF_PER_SHARE_EST).toFixed(1);
  const epsGrowth = ((EPS_EST - PRIOR_EPS) / PRIOR_EPS) * 100;
  const peg = +(pe / epsGrowth).toFixed(2);
  return {
    ...financials,
    reverseDcf,
    keyMetrics: financials.keyMetrics.map(m =>
      m === dilutedEps
        ? dilutedEpsWithStressTest
        : m === fcfPerShare
          ? fcfPerShareWithStressTest
          : m
    ),
    criticalMetrics: financials.criticalMetrics.map(m => {
      if (m.label === 'P/E ratio') {
        const values = [...m.values];
        values[values.length - 1] = pe;
        const scenario = buildAdjustedPeScenario(price);
        return {
          ...m,
          values,
          yearNotes: {
            ...m.yearNotes,
            FY21: `Stress test: ${negativeAdjustedNote}`,
            FY22: `Stress test: ${negativeAdjustedNote}`,
            FY27E: `Calculated from $${price.toFixed(2)} divided by consensus diluted EPS of $${EPS_EST}. The stress test P/E of ${scenario.values.at(-1)} divides the same price by stress test EPS of $${adjustedEpsEst.toFixed(2)}.`,
          },
          scenario,
        };
      }
      if (m.label === 'P/FCF ratio') {
        const stressedPfcf = buildStressedPfcf(price);
        const values = [...m.values];
        values[values.length - 1] = pfcf;
        return {
          ...m,
          values,
          yearNotes: {
            ...m.yearNotes,
            ...stressedPfcf.notes,
            FY27E: `Calculated from $${price.toFixed(2)} divided by consensus FCF per share of $${FCF_PER_SHARE_EST}.${stressedPfcf.forwardNote}`,
          },
          scenario: stressedPfcf.scenario,
        };
      }
      if (m.label === 'PEG ratio') {
        const values = [...m.values];
        values[values.length - 1] = peg;
        return {
          ...m,
          values,
          yearNotes: {
            ...m.yearNotes,
            FY27E: `Calculated from the forward P/E of ${pe} divided by the FY26-to-FY27 EPS growth rate of ${epsGrowth.toFixed(1)}%.`,
          },
        };
      }
      return m;
    }),
  };
}

export function NvdaPage() {
  const { price, hero: h, addon } = usePriceHero(hero, priceConfig);
  const dynamicFinancials = buildDynamicFinancials(price);
  return (
    <SoftwareTemplate
      navbar={navbar}
      hero={h}
      heroAddon={addon}
      financials={dynamicFinancials}
      extraSections={nvdaSections}
      figuresDate='last Sunday of January'
      footer={footer}
    />
  );
}
