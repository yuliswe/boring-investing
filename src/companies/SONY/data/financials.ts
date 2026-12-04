import type { SoftwareFinancials } from '@/templates/SoftwareTemplate';

export const expenseYears = [
  'FY16',
  'FY17',
  'FY18',
  'FY19',
  'FY20',
  'FY21',
  'FY22',
  'FY23',
  'FY24',
  'FY25',
];

export const revenueByYear = [
  6527.499, 7329.755, 7396.401, 6965.971, 7339.94, 8402.217, 10101.979,
  11260.037, 12034.917, 12479.62,
];

const operatingLines = [
  {
    label: 'Cost of sales',
    desc: 'Cost of making consoles, sensors, TVs and cameras, plus royalties, content amortization and production costs for games, music and films. Under IFRS from FY20 it includes the amortization of film and game content.',
    values: [
      4761.541, 5199.748, 5160.284, 4764.014, 5076.858, 5856.925, 7186.767,
      8089.317, 8504.81, 8635.225,
    ],
  },
  {
    label: 'Selling, general and administrative',
    desc: 'Advertising, distribution, sales staff and corporate overhead.',
    values: [
      1501.957, 1578.716, 1572.714, 1497.764, 1468.672, 1582.85, 1961.906,
      2156.156, 2256.829, 2298.638,
    ],
  },
  {
    label: 'Other operating (income) expense, net',
    desc: 'Impairments, restructuring and gains on selling businesses and assets. FY16 includes the ¥112.1B Pictures goodwill impairment, FY18 the ¥116.9B gain on remeasuring EMI Music Publishing when Sony took control, FY21 the ¥70.0B gain on selling GSN Games, and FY25 the ¥120.1B impairment of Bungie, partly offset by a ¥43.9B gain on land and a ¥34.7B gain on remeasuring Peanuts when Sony took control.',
    values: [
      148.887, 4.008, -71.672, -3.841, 5.698, -66.158, -5.566, -10.134, -11.222,
      34.056,
    ],
  },
  {
    label: 'Equity-method (profit) loss',
    desc: 'Sony’s share of the profit or loss of associates and joint ventures, which Sony reports above operating income. FY25 includes a ¥44.9B loss at Sony Honda Mobility, the electric-car venture that cancelled its cars in 2026. Shown as an expense, so a profit is negative.',
    values: [
      -7.164, -8.63, 2.317, -9.741, -11.551, -23.646, -24.449, -10.557, 7.865,
      64.194,
    ],
  },
];

export const expenseLines: {
  label: string;
  desc: string;
  values: number[];
  indent?: number;
}[] = [
  {
    label: 'Operating expenses',
    desc: 'Cost of sales, SG&A, other operating items and the equity-method result, which together take sales down to operating income.',
    values: expenseYears.map(
      (_, i) =>
        +operatingLines.reduce((sum, l) => sum + l.values[i], 0).toFixed(3)
    ),
  },
  ...operatingLines.map(l => ({ ...l, indent: 1 })),
  {
    label: 'Non-operating items, net',
    desc: 'Interest, dividends, foreign exchange and gains or losses on securities. Sony reports a single net figure without Financial Services before FY23, and the dividends that Sony Financial paid its parent (¥14.4B in FY16 rising to ¥41.3B in FY22) are taken out so that the series matches continuing operations. FY18 includes ¥117.8B of gains on Spotify shares. Shown as an expense, so net income is negative.',
    values: [
      37.083, 35.811, -117.486, 45.989, -42.71, 84.836, 27.893, -59.831,
      -66.563, 25.133,
    ],
  },
  {
    label: 'Income taxes',
    desc: 'Income tax as reported. FY18 was almost nil because of a ¥154.2B US tax benefit, and FY20 was a credit because Sony released a ¥214.9B valuation allowance on Japanese deferred tax assets.',
    values: [
      76.454, 99.945, 0.335, 141.552, -89.162, 183.689, 172.528, 239.105,
      257.48, 367.108,
    ],
  },
  {
    label: 'Noncontrolling interests',
    desc: 'The share of subsidiaries’ profit that belongs to their minority owners.',
    values: [
      8.502, 9.311, 8.778, 7.092, 2.124, 5.736, 6.124, 9.394, 18.287, 24.373,
    ],
  },
];

export const cashFlowStatementYears = [...expenseYears, 'FY26E'];

export const cashFlowStatementLines = [
  {
    label: 'Net cash flow',
    desc: 'Net change in cash and cash equivalents without Financial Services, including exchange-rate effects. FY23–FY25 add up operating, investing and financing cash flow and the exchange-rate effect for continuing operations.',
    values: [
      -58.151,
      501.436,
      -235.588,
      1.038,
      327.28,
      -129.268,
      -436.089,
      195.698,
      771.381,
      444.2,
      null,
    ],
  },
  {
    label: 'Operating activities',
    desc: 'Net cash provided by operating activities. Spending on film, TV and game content counts here rather than as capital spending. FY26E is Sony’s forecast of ¥1.6T.',
    values: [
      445.77, 771.651, 753.439, 762.85, 1150.265, 813.268, 415.473, 1103.645,
      1971.349, 1966.292, 1600,
    ],
  },
  {
    label: 'Investing activities',
    desc: 'Net cash used in investing activities.',
    values: [
      -299.435,
      -163.088,
      -520.379,
      -363.089,
      -542.165,
      -711.14,
      -1032.026,
      -793.159,
      -903.196,
      -784.193,
      null,
    ],
  },
  {
    label: 'Capital expenditures',
    desc: 'Payments for property, plant and equipment and other intangible assets, mostly image-sensor fabs. Before FY20, under US GAAP, the line also included music catalogs and artist contracts.',
    values: [
      -321.2,
      -249.77,
      -294.044,
      -420.149,
      -458.7,
      -420.542,
      -590.32,
      -605.779,
      -620.985,
      -457.681,
      null,
    ],
    indent: 1,
  },
  {
    label: 'Acquisitions',
    desc: 'Payments for purchases of businesses, net of cash acquired: EMI Music Publishing in FY18, Crunchyroll in FY21, Bungie in FY22, and music, anime and Peanuts deals since. Some earlier deals were paid through financing activities instead.',
    values: [
      0,
      0,
      -244.197,
      0,
      -15.26,
      -277.618,
      -283.402,
      -199.255,
      -294.417,
      -185.355,
      null,
    ],
    indent: 1,
  },
  {
    label: 'Other investing',
    desc: 'Investments and advances, sales of assets and businesses, and other items.',
    values: [
      21.765,
      86.682,
      17.862,
      57.06,
      -68.205,
      -12.98,
      -158.304,
      11.875,
      12.206,
      -141.157,
      null,
    ],
    indent: 1,
  },
  {
    label: 'Financing activities',
    desc: 'Net cash used in financing activities.',
    values: [
      -173.425,
      -54.083,
      -521.113,
      -377.08,
      -317.505,
      -325.765,
      95.527,
      -197.383,
      -277.303,
      -833.508,
      null,
    ],
  },
  {
    label: 'Share buybacks',
    desc: 'Purchases of treasury stock. FY25 was a record ¥522.1B, and the current facility allows up to ¥500B between May 2026 and May 2027.',
    values: [
      0,
      -0.198,
      -100.177,
      -200.211,
      -0.366,
      -88.624,
      -99.248,
      -202.974,
      -285.548,
      -522.089,
      null,
    ],
    indent: 1,
  },
  {
    label: 'Dividends paid',
    desc: 'Dividends paid to Sony shareholders.',
    values: [
      -25.301,
      -28.49,
      -38.067,
      -49.574,
      -61.288,
      -74.342,
      -86.568,
      -98.62,
      -115.253,
      -135.028,
      null,
    ],
    indent: 1,
  },
  {
    label: 'Other financing',
    desc: 'Borrowing and repayment, lease payments and other items. FY18 includes repaying debt, FY20 the ¥396.7B tender offer that bought out the minority shareholders of Sony Financial, and FY22 new borrowing.',
    values: [
      -148.124,
      -25.395,
      -382.869,
      -127.295,
      -255.851,
      -162.799,
      281.343,
      104.211,
      123.498,
      -176.391,
      null,
    ],
    indent: 1,
  },
  {
    label: 'Free cash flow',
    desc: 'Operating cash flow minus capital expenditures. FY26E is the consensus estimate.',
    values: [
      124.57, 521.881, 459.395, 342.701, 691.565, 392.726, -174.847, 497.866,
      1350.364, 1508.611, 1272.29,
    ],
  },
];

const financials: SoftwareFinancials = {
  guidanceYears: ['FY26E'],
  estimateNote:
    'FY26E revenue, operating income and net income are Sony’s forecast of 5 November 2026 (¥13.0T, ¥1.87T and ¥1.33T), and EPS divides that net income by the 5.895B weighted diluted shares of the first half. Free cash flow is the stockanalysis.com consensus of ¥1.27T (S&P Global, 22 analysts, updated 7 November 2026), because Sony forecasts only operating cash flow. Consensus EPS is ¥237.54, 5% above the figure from Sony’s forecast.',
  criticalMetrics: [
    {
      label: 'P/E ratio',
      values: [null, 16.1, 7.2, 15.4, 15.8, 20.1, 19.2, 18.9, 21.7, 19.2, 18.8],
      format: { decimals: 1 },
      invertColor: true,
      median10y: 18.9,
      guidanceCount: 1,
      yearNotes: {
        FY16: 'Not meaningful, because FY16 earnings were close to zero after the ¥112.1B Pictures goodwill impairment.',
        FY18: 'Earnings were lifted by the EMI remeasurement gain, gains on Spotify shares and a US tax benefit, which together came to about ¥390B.',
        FY26E:
          'Calculated from the default price of $26.42 times ¥160.58 per dollar, divided by EPS of ¥225.60 from Sony’s net income forecast.',
      },
    },
    {
      label: 'P/FCF ratio',
      values: [
        38.9,
        12.7,
        13.2,
        23.4,
        21.2,
        39.7,
        null,
        32.2,
        17.1,
        13.1,
        19.7,
      ],
      format: { decimals: 1 },
      invertColor: true,
      median10y: 21.2,
      guidanceCount: 1,
      yearNotes: {
        FY22: 'Not meaningful, because free cash flow turned negative when operating cash flow halved to ¥415B while capital spending rose to ¥590B.',
        FY26E:
          'Calculated from the default price of $26.42 times ¥160.58 per dollar, divided by consensus FCF per share of ¥215.81.',
      },
    },
  ],
  criticalSection: {
    chartNote:
      'Historical ratios divide the NYSE close on the last trading day of each fiscal year, converted to yen at the Federal Reserve rate that day, by EPS and FCF per share in yen. Closes are adjusted for the 2024 share split but not for the 2025 Sony Financial distribution.',
  },
  keyMetrics: [
    {
      label: 'Diluted EPS',
      values: [
        0.04, 63.58, 129.94, 82.89, 148.76, 124.35, 125.15, 137.06, 175.71,
        171.44, 225.6,
      ],
      format: { prefix: '¥', decimals: 2 },
      median10y: 127.55,
      guidanceCount: 1,
      yearNotes: {
        FY16: 'FY16–FY22 divide net income without Financial Services by diluted shares, because Sony reported EPS only for the whole group.',
        FY25: 'Continuing operations. Including the ¥1.36T loss on the Sony Financial spin-off, diluted EPS was a loss of ¥54.36.',
        FY26E:
          'Sony’s net income forecast of ¥1.33T divided by 5.895B diluted shares. First-half EPS was ¥134.30.',
      },
    },
    {
      label: 'Free cash flow per share',
      values: [
        19.34, 80.76, 70.97, 54.3, 110.62, 62.77, -28.17, 80.6, 222.28, 250.88,
        215.81,
      ],
      format: { prefix: '¥', decimals: 2 },
      median10y: 75.79,
      guidanceCount: 1,
      yearNotes: {
        FY26E:
          'Consensus free cash flow of ¥1.27T divided by 5.895B diluted shares.',
      },
    },
    {
      label: 'ROE %',
      values: [0.0, 20.8, 33.5, 17.4, 24.8, 16.4, 13.9, 13.0, 14.5, 13.0],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 15.5,
      yearNotes: {
        FY16: 'Uses year-end equity, because the ex-Financial Services balance sheet for March 2016 is not in the filings used.',
      },
    },
    {
      label: 'ROIC %',
      values: [4.8, 22.3, 24.8, 19.6, 17.7, 18.0, 12.9, 10.9, 12.6, 14.5],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 16.1,
    },
    {
      label: 'Debt to equity ratio',
      values: [0.4, 0.33, 0.2, 0.15, 0.14, 0.1, 0.15, 0.16, 0.15, 0.13],
      format: { decimals: 2 },
      invertColor: true,
      median10y: 0.15,
    },
    {
      label: 'Sustainable growth rate %',
      values: [null, 19.4, 32.0, 15.8, 23.2, 14.8, 12.4, 11.5, 12.9, 11.3],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 14.8,
      yearNotes: {
        FY16: 'Not meaningful, because dividends were about a hundred times net income.',
      },
    },
    {
      label: 'Net margin %',
      values: [0.0, 5.6, 11.4, 7.5, 12.7, 9.3, 7.7, 7.5, 8.9, 8.3],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 8.0,
    },
    {
      label: 'Free cash flow margin %',
      values: [1.9, 7.1, 6.2, 4.9, 9.4, 4.7, -1.7, 4.4, 11.2, 12.1, 9.8],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 5.6,
      guidanceCount: 1,
      yearNotes: {
        FY26E:
          'Consensus free cash flow of ¥1.27T divided by Sony’s sales forecast of ¥13.0T.',
      },
    },
  ],
  keySection: {
    chartNote:
      'All figures exclude Financial Services. EPS and FCF per share are in yen and adjusted for the five-for-one split of October 2024. ROE uses average equity without Financial Services, which carried the Sony Financial investment at cost until the spin-off. ROIC is operating income taxed at 30% over average equity plus borrowings minus cash, excluding lease liabilities. Debt to equity excludes leases, and lease liabilities from FY20 to FY24 are estimated, because Sony did not split them out without Financial Services.',
  },
  revenueSection: {
    currency: '¥',
    decimals: 0,
    kicker:
      'Sales, operating income and net income without Financial Services, in billions of yen.',
    revenueDesc:
      'Sales without Financial Services. FY23–FY25 are continuing operations after the October 2025 spin-off of Sony Financial Group. FY26E is Sony’s forecast.',
    operatingIncomeDesc:
      'Operating income without Financial Services, which includes Sony’s share of equity-method profit. FY26E is Sony’s forecast.',
    netIncomeDesc:
      'Net income attributable to Sony shareholders without Financial Services, less the dividends that Sony Financial paid its parent before FY23. FY26E is Sony’s forecast.',
    chartNote:
      'FY16–FY19 are US GAAP and FY20 onward IFRS. Sales fell in FY19 as Sony sold fewer PS4 consoles and phones, and jumped in FY22 as PlayStation hardware sales nearly doubled. FY25 net income excludes the ¥1.36T loss on the Sony Financial spin-off, which made the group’s net income a ¥326.9B loss.',
  },
  revenue: [
    {
      year: 'FY16',
      revenue: 6527.499,
      operatingIncome: 122.278,
      netIncome: 0.239,
    },
    {
      year: 'FY17',
      revenue: 7329.755,
      operatingIncome: 555.913,
      netIncome: 410.846,
    },
    {
      year: 'FY18',
      revenue: 7396.401,
      operatingIncome: 732.758,
      netIncome: 841.131,
    },
    {
      year: 'FY19',
      revenue: 6965.971,
      operatingIncome: 717.775,
      netIncome: 523.142,
    },
    {
      year: 'FY20',
      revenue: 7339.94,
      operatingIncome: 800.263,
      netIncome: 930.011,
    },
    {
      year: 'FY21',
      revenue: 8402.217,
      operatingIncome: 1052.246,
      netIncome: 777.985,
    },
    {
      year: 'FY22',
      revenue: 10101.979,
      operatingIncome: 983.321,
      netIncome: 776.776,
    },
    {
      year: 'FY23',
      revenue: 11260.037,
      operatingIncome: 1035.255,
      netIncome: 846.587,
    },
    {
      year: 'FY24',
      revenue: 12034.917,
      operatingIncome: 1276.635,
      netIncome: 1067.431,
    },
    {
      year: 'FY25',
      revenue: 12479.62,
      operatingIncome: 1447.507,
      netIncome: 1030.893,
    },
    { year: 'FY26E', revenue: 13000, operatingIncome: 1870, netIncome: 1330 },
  ],
  thesis: [
    'Sony has become an entertainment company. Games, music and pictures earned ¥1.02T of the ¥1.53T of segment operating income in FY25, and the electronics business that once defined it is moving into a joint venture controlled by TCL from April 2027.',
    'PlayStation earns more from software and subscriptions than from consoles. Digital software, add-on content and network services were ¥3.18T of the ¥4.57T of game sales in FY25, up from ¥0.71T in FY16, and Sony expects game operating income to rise from ¥463B to ¥700B in FY26.',
    'Sony returns most of its free cash flow. It bought back ¥522B of shares in FY25 and has a ¥500B facility running to May 2027, it has cut its diluted share count by 7% since FY17, and it held ¥561B of net cash at 30 September 2026.',
  ],
};

export default financials;
