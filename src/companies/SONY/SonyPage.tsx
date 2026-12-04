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
} from './data/financials';
import segments, { type SonySegment } from './data/segments';

const navbar = {
  brand: 'Ledger',
  links: [
    { label: 'Companies', href: '/', active: true },
    { label: 'Screens', href: '#' },
    { label: 'Watchlist', href: '#' },
  ],
};

const hero: HeroData = {
  symbol: 'SONY',
  name: 'Sony Group Corporation',
  sector: 'Entertainment & Electronics',
  tags: ['Large Cap', 'Buyback', 'Dividend'],
  price: '$26.42',
  changePct: -2.47,
  priceNote: 'NYSE close, 3 December',
  summary:
    'Japanese group that sells PlayStation consoles, games and subscriptions, owns Sony Music and Sony Pictures, makes image sensors for smartphones, and still sells cameras and TVs. It spun off its insurance and banking arm, Sony Financial Group, in October 2025, so the figures below exclude Financial Services in every year.',
};

const USD_JPY = 160.58;

const priceConfig: PriceConfig = {
  symbol: 'SONY',
  defaultPrice: 26.42,
  currency: '$',
  referenceClose: 27.09,
};

const pctFormat = { suffix: '%', decimals: 1 };
const billionFormat = { prefix: '¥', suffix: 'B', decimals: 0 };

function toShareOfRevenue(values: (number | null)[]): (number | null)[] {
  return values.map((v, i) =>
    v !== null && revenueByYear[i]
      ? +((v / revenueByYear[i]) * 100).toFixed(1)
      : null
  );
}

function buildExpensesSection(): SectionData {
  const linePcts = expenseLines.map(l => toShareOfRevenue(l.values));
  const topLevel = linePcts.filter((_, li) => !expenseLines[li].indent);
  const totalPct = expenseYears.map((_, i) => {
    const vals = topLevel.map(lp => lp[i]);
    return vals.every(v => v !== null)
      ? +vals.reduce((sum, v) => sum + (v as number), 0).toFixed(1)
      : null;
  });
  return {
    rank: 500,
    id: 'expenses',
    title: 'Cost Analysis',
    kicker:
      'Every line of the income statement from sales to net income, as a share of sales, using the categories Sony reports for its business without Financial Services.',
    kind: 'multi',
    years: expenseYears,
    mode: 'share',
    invert: true,
    baseLabel: '0%',
    warning:
      'FY16 includes a ¥112.1B goodwill impairment in Pictures, FY18 about ¥390B of one-off gains and tax benefits, and FY20 a ¥214.9B tax credit, so total expenses in those years are distorted.',
    series: [
      {
        label: 'Total expenses',
        desc: 'Sales minus net income attributable to Sony shareholders, covering operating expenses, non-operating items, income taxes and noncontrolling interests.\nShown as a percentage of sales.',
        values: totalPct,
        format: pctFormat,
        total: true,
      },
      ...expenseLines.map((l, li) => ({
        label: l.label,
        desc: l.desc + '\nShown as a percentage of sales.',
        values: linePcts[li],
        format: pctFormat,
        ...(l.indent && { indent: l.indent }),
      })),
    ],
    chartNote:
      'Shares of sales from the filed statements without Financial Services. Operating expenses, non-operating items, income taxes and noncontrolling interests sum to total expenses, and indented lines break down the line above. Cost of sales has stayed between 68% and 73% of sales, rising to 72% in FY23 as PS5 consoles grew and falling back to 69% in FY25, while SG&A fell from 23% of sales in FY16 to 18% in FY25. Deltas are additive (pp); lower is better, so a fall shows green.',
  };
}

function buildCashFlowStatementSection(): SectionData {
  return {
    rank: 560,
    id: 'cashflow-statement',
    title: 'Cash Flow',
    kicker:
      'The three sections of the cash flow statement plus free cash flow, in billions of yen, without Financial Services. Net cash flow is the net change in cash for the year.',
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
      'FY16–FY22 come from the “Sony without Financial Services” cash flow statements in Sony’s earnings releases, and FY23–FY25 are continuing operations in the FY25 20-F. Free cash flow more than doubled in FY24 as operating cash flow rose to ¥1.97T. FY26E operating cash flow is Sony’s forecast and free cash flow the consensus estimate; the other FY26E lines have no estimate.',
  };
}

const segmentFormat = { prefix: '¥', suffix: 'B', decimals: 0 };

function segmentSeries(
  rows: SonySegment[],
  total: (number | null)[],
  totalLabel: string,
  totalDesc: string
) {
  const line = (label: string, desc: string, key: keyof SonySegment) => ({
    label,
    desc,
    values: rows.map(r => r[key] as number),
    format: segmentFormat,
  });
  return [
    {
      label: totalLabel,
      desc: totalDesc,
      values: total,
      format: segmentFormat,
      total: true,
    },
    line(
      'Game & Network Services',
      'PlayStation consoles, games, add-on content and the PlayStation Plus subscription.',
      'gns'
    ),
    line(
      'Music',
      'Recorded music, music publishing, and visual media and platform, which includes anime production.',
      'music'
    ),
    line(
      'Pictures',
      'Sony Pictures films, television production and media networks, including the Crunchyroll anime service.',
      'pictures'
    ),
    line(
      'Entertainment, Technology & Services',
      'TVs, audio, cameras, smartphones and professional equipment. FY16 adds up the former Home Entertainment & Sound, Imaging Products & Solutions and Mobile Communications segments.',
      'ets'
    ),
    line(
      'Imaging & Sensing Solutions',
      'Image sensors, mainly for smartphones. FY16 is the former Semiconductors segment.',
      'iss'
    ),
    line(
      'All Other and Corporate',
      'Smaller businesses outside the five segments, plus corporate costs and eliminations. Calculated as the total minus the five segments.',
      'other'
    ),
  ];
}

function buildRevenueSection(): SectionData {
  const s = segments.segments;
  return {
    rank: 400,
    id: 'revenue',
    title: 'Revenue Streams',
    kicker:
      'Sales to external customers by segment, in billions of yen. Games grew from 24% of sales in FY16 to 37% in FY25, and music from 10% to 17%, while electronics fell from 36% to 18%.',
    kind: 'multi',
    mode: 'absolute',
    years: s.map(x => x.year),
    series: segmentSeries(
      s,
      revenueByYear,
      'Total sales',
      'Sales without Financial Services.'
    ),
    chartNote:
      'Each year uses the latest filing that restates it, so earlier years follow older segment definitions. Sony moved some businesses from All Other into ET&S in FY21 and restated only FY20. Sony forecasts FY26 sales by segment including sales between segments, so the forecast is not shown here.',
  };
}

function buildSegmentProfitSection(): SectionData {
  const o = segments.operatingIncome;
  return {
    rank: 402,
    id: 'segment-profit',
    title: 'Operating Income by Segment',
    kicker:
      'Operating income by segment in billions of yen. Music has earned more than Pictures in every year except FY21, and FY26E is Sony’s forecast, which expects games to earn ¥700B.',
    kind: 'multi',
    mode: 'absolute',
    guidanceCount: 1,
    years: o.map(x => x.year),
    series: segmentSeries(
      o,
      financials.revenue.map(r => r.operatingIncome),
      'Operating income',
      'Operating income without Financial Services.'
    ),
    chartNote:
      'FY16 Pictures includes the ¥112.1B goodwill impairment. FY18 Music includes the ¥116.9B gain on taking control of EMI Music Publishing. FY25 games include the ¥120.1B Bungie impairment, and FY25 All Other includes the ¥44.9B Sony Honda Mobility loss.',
  };
}

function buildRegionSection(): SectionData {
  const r = segments.regions;
  const series = (
    label: string,
    desc: string,
    key: keyof (typeof r)[number]
  ) => ({
    label,
    desc,
    values: r.map(x => x[key] as number),
    format: segmentFormat,
  });
  return {
    rank: 405,
    id: 'regions',
    title: 'Sales by Region',
    kicker:
      'Sales by the location of the customer, in billions of yen. The United States grew from 26% of sales in FY16 to 33% in FY25, and Japan fell from 20% to 11%.',
    kind: 'multi',
    mode: 'absolute',
    years: r.map(x => x.year),
    series: [
      {
        label: 'Total sales',
        desc: 'Sum of all regions.',
        values: revenueByYear,
        format: segmentFormat,
        total: true,
      },
      series(
        'Japan',
        'Japan without Financial Services, whose revenue was all in Japan. FY16–FY22 subtract Financial Services revenue from the reported figure.',
        'japan'
      ),
      series('United States', 'The United States.', 'usa'),
      series('Europe', 'Europe.', 'europe'),
      series('China', 'Mainland China.', 'china'),
      series(
        'Asia-Pacific',
        'Asia-Pacific outside Japan and China.',
        'asiaPacific'
      ),
      series(
        'Other areas',
        'The Americas outside the United States, the Middle East and Africa.',
        'other'
      ),
    ],
    chartNote:
      'The yen weakened from ¥111 per dollar at the end of FY16 to ¥159 at the end of FY25, which lifts overseas sales when they are reported in yen.',
  };
}

function buildGameSection(): SectionData {
  const g = segments.gameSales;
  const gns = segments.segments.map(x => x.gns);
  const series = (
    label: string,
    desc: string,
    key: keyof (typeof g)[number]
  ) => ({
    label,
    desc,
    values: g.map(x => x[key] as number),
    format: segmentFormat,
  });
  return {
    rank: 407,
    id: 'playstation',
    title: 'PlayStation Sales',
    kicker:
      'Game & Network Services sales by category, in billions of yen. Software, add-on content and subscriptions earned 70% of PlayStation sales in FY25, up from 45% in FY16.',
    kind: 'multi',
    mode: 'absolute',
    years: g.map(x => x.year),
    series: [
      {
        label: 'Game & Network Services',
        desc: 'External sales of the segment.',
        values: gns,
        format: segmentFormat,
        total: true,
      },
      series(
        'Digital software and add-on content',
        'Games and in-game content sold through the PlayStation Store, including games from other publishers, on which Sony takes a share.',
        'digitalSoftware'
      ),
      series(
        'Network services',
        'Mainly PlayStation Plus subscriptions.',
        'networkServices'
      ),
      series(
        'Hardware and others',
        'Consoles, accessories, physical games and other sales.',
        'hardware'
      ),
    ],
    chartNote:
      'Hardware peaks with each console cycle. PS4 hardware fell in FY19, and PS5 hardware almost doubled in FY22 and then declined in FY24 and FY25. Network services rose every year, and digital software rose in every year except FY19 and FY21.',
  };
}

const sonySections: SectionData[] = [
  buildExpensesSection(),
  buildCashFlowStatementSection(),
  buildRevenueSection(),
  buildSegmentProfitSection(),
  buildRegionSection(),
  buildGameSection(),
  {
    rank: 600,
    id: 'filings',
    title: 'Filings',
    kicker:
      'The main filings with the SEC in the last twelve months, newest first. Sony files an annual 20-F and furnishes quarterly results and other news on Form 6-K.',
    kind: 'rows',
    entries: [
      {
        kind: '6-K',
        note: 'Buyback status: 99.6M shares bought for ¥367.2B under the ¥500B facility by 30 November',
        date: 'Dec 3 2026',
      },
      {
        kind: '6-K',
        note: 'Semi-annual report for the half year to 30 September',
        date: 'Nov 10 2026',
      },
      {
        kind: '6-K',
        note: 'Q2 FY26 results; forecast raised to ¥13.0T of sales and ¥1.87T of operating income',
        date: 'Nov 5 2026',
      },
      {
        kind: '6-K',
        note: 'Definitive agreement with TSMC for an image-sensor joint venture in Kumamoto',
        date: 'Aug 11 2026',
      },
      {
        kind: '6-K',
        note: 'Q1 FY26 results and higher forecast; Kumamoto earthquake halts a sensor fab',
        date: 'Jul 31 2026',
      },
      {
        kind: '6-K',
        note: 'Issue of $1B of senior notes due 2031 and 2036',
        date: 'Jun 30 2026',
      },
      {
        kind: '20-F',
        note: 'Annual report for fiscal year 2025, ended 31 March 2026',
        date: 'Jun 18 2026',
      },
      {
        kind: '6-K',
        note: 'FY25 results, FY26 forecast, a ¥500B buyback facility and a dividend raised to ¥35',
        date: 'May 8 2026',
      },
      {
        kind: '6-K',
        note: 'Sony Honda Mobility scaled down after its electric cars are cancelled',
        date: 'Apr 21 2026',
      },
      {
        kind: '6-K',
        note: 'Agreements to move the TV and audio business into a joint venture 51% owned by TCL',
        date: 'Mar 31 2026',
      },
      {
        kind: '6-K',
        note: 'Purchase of WildBrain’s 41% of Peanuts for C$630M, taking Sony to 80%',
        date: 'Mar 3 2026',
      },
      {
        kind: '6-K',
        note: 'Q3 FY25 results and higher forecast',
        date: 'Feb 5 2026',
      },
    ],
  },
];

const footer: FooterData = {
  links: [
    {
      label: 'Investor Relations',
      href: 'https://www.sony.com/en/SonyInfo/IR/',
    },
    {
      label: 'Financial Results',
      href: 'https://www.sony.com/en/SonyInfo/IR/library/presen/er/',
    },
  ],
  externalLinks: [
    {
      label: 'SEC EDGAR',
      href: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000313838',
    },
    {
      label: 'Yahoo Finance',
      href: 'https://finance.yahoo.com/quote/SONY/',
    },
  ],
};

const fcfLine = cashFlowStatementLines.find(l => l.label === 'Free cash flow')!;
const fcfAt = (year: string) =>
  fcfLine.values[cashFlowStatementYears.indexOf(year)]!;

const reverseDcf: ReverseDcfData = {
  companyName: 'Sony',
  actualYear: 'FY25',
  forwardYear: 'FY26E',
  reportingCurrency: '¥',
  fxRate: +(1 / USD_JPY).toFixed(6),
  fxSource: `¥${USD_JPY} per dollar on 3 December 2026`,
  paths: [
    {
      label: 'Free cash flow',
      column: 'Consensus',
      phrase: 'on consensus free cash flow',
      actual: fcfAt('FY25'),
      forward: fcfAt('FY26E'),
    },
  ],
  startNote: 'consensus FY26E free cash flow',
  actualNote: `Actual FY25 free cash flow from continuing operations of ¥${fcfAt('FY25').toFixed(0)}B.`,
  forwardNote: `Consensus FY26E free cash flow of ¥${fcfAt('FY26E').toFixed(0)}B, below the FY25 record of ¥${fcfAt('FY25').toFixed(0)}B.`,
  sharesOutstanding: 5.8398,
  sharesSource:
    'shares outstanding excluding treasury stock at 30 September 2026',
  netCash: 561.46,
  netCashSource:
    '¥2,009B of cash at 30 September 2026 minus ¥1,448B of borrowings excluding lease liabilities; the 16.4% stake in Sony Financial Group and other listed holdings are excluded',
};

const EPS_EST_YEN = 225.6;
const FCF_PER_SHARE_EST_YEN = 215.81;

function buildDynamicFinancials(price: number) {
  const priceYen = price * USD_JPY;
  const pe = +(priceYen / EPS_EST_YEN).toFixed(1);
  const pfcf = +(priceYen / FCF_PER_SHARE_EST_YEN).toFixed(1);
  const priceText = `$${price.toFixed(2)}`;
  return {
    ...financials,
    reverseDcf,
    criticalMetrics: financials.criticalMetrics.map(m => {
      if (m.label === 'P/E ratio') {
        const values = [...m.values];
        values[values.length - 1] = pe;
        return {
          ...m,
          values,
          yearNotes: {
            ...m.yearNotes,
            FY26E: `Calculated from ${priceText} times ¥${USD_JPY} per dollar, divided by EPS of ¥${EPS_EST_YEN.toFixed(2)} from Sony’s net income forecast.`,
          },
        };
      }
      if (m.label === 'P/FCF ratio') {
        const values = [...m.values];
        values[values.length - 1] = pfcf;
        return {
          ...m,
          values,
          yearNotes: {
            ...m.yearNotes,
            FY26E: `Calculated from ${priceText} times ¥${USD_JPY} per dollar, divided by consensus FCF per share of ¥${FCF_PER_SHARE_EST_YEN}.`,
          },
        };
      }
      return m;
    }),
  };
}

export function SonyPage() {
  const { price, hero: h, addon } = usePriceHero(hero, priceConfig);
  return (
    <SoftwareTemplate
      navbar={navbar}
      hero={h}
      heroAddon={addon}
      financials={buildDynamicFinancials(price)}
      extraSections={sonySections}
      figuresDate='31 March'
      footer={footer}
    />
  );
}
