import type { SoftwareFinancials } from '@/templates/SoftwareTemplate';

export const expenseYears = [
  'FY17',
  'FY18',
  'FY19',
  'FY20',
  'FY21',
  'FY22',
  'FY23',
  'FY24',
  'FY25',
  'FY26',
];

export const revenueByYear = [
  6.91, 9.71, 11.72, 10.92, 16.68, 26.91, 26.97, 60.92, 130.5, 215.94,
];

export const expenseLines = [
  {
    label: 'Cost of revenue',
    desc: 'Direct costs of producing GPU and networking products, including wafer fabrication, assembly, test, and packaging costs, warranty, and inventory provisions.',
    values: [2.85, 3.89, 4.55, 4.15, 6.28, 9.44, 11.62, 16.62, 32.64, 62.48],
  },
  {
    label: 'Research and development',
    desc: 'Engineering salaries, stock-based compensation allocated to R&D, prototype costs, and tools for GPU architecture, software, and AI platform development.',
    values: [1.46, 1.8, 2.38, 2.83, 3.92, 5.27, 7.34, 8.68, 12.91, 18.5],
  },
  {
    label: 'Selling, general & administrative',
    desc: 'Sales, marketing, management, legal, finance, and other corporate costs including allocated stock-based compensation.',
    values: [0.66, 0.82, 0.99, 1.09, 1.94, 2.17, 2.44, 2.65, 3.49, 4.58],
  },
  {
    label: 'Other operating',
    desc: 'Non-recurring operating charges. FY23 includes a $1.35B charge for the terminated Arm Holdings acquisition.',
    values: [0, 0, 0, 0, 0, 0, 1.35, 0, 0, 0],
  },
  {
    label: 'Non-operating, net',
    desc: 'Interest expense on debt minus interest and investment income. Negative values represent net income from investments exceeding interest costs.',
    values: [0.12, 0.01, -0.1, -0.12, 0.12, 0.1, 0.04, -0.85, -2.57, -11.06],
  },
  {
    label: 'Income taxes',
    desc: 'Provision for income taxes. Negative values in FY19 and FY23 reflect tax benefits from the TCJA transition and deferred tax asset revaluations.',
    values: [0.15, 0.15, -0.25, 0.17, 0.08, 0.19, -0.19, 4.06, 11.15, 21.38],
  },
];

export const cashFlowStatementYears = [
  'FY21',
  'FY22',
  'FY23',
  'FY24',
  'FY25',
  'FY26',
  'FY27E',
];

export const cashFlowStatementLines = [
  {
    label: 'Net cash flow',
    desc: 'Net change in cash: the sum of operating, investing, and financing activities.',
    values: [-10.049, 1.143, 1.399, 3.891, 1.309, 2.016, null],
  },
  {
    label: 'Operating activities',
    desc: 'Net cash provided by operating activities, starting from net income and adjusted for non-cash charges and working capital changes.',
    values: [5.822, 9.108, 5.641, 28.09, 64.089, 102.718, null],
  },
  {
    label: 'Funds from operations',
    desc: 'Net income plus non-cash adjustments (depreciation, amortization, stock-based compensation, deferred taxes, and gains/losses on investments) before working capital changes.',
    values: [6.525, 12.471, 7.848, 31.812, 73.472, 118.667, null],
    indent: 1,
  },
  {
    label: 'Changes in working capital',
    desc: 'Net cash effect of changes in operating assets and liabilities: accounts receivable, inventories, prepaid expenses, accounts payable, accrued liabilities, and other non-current liabilities.',
    values: [-0.703, -3.363, -2.207, -3.722, -9.383, -15.949, null],
    indent: 1,
  },
  {
    label: 'Investing activities',
    desc: 'Net cash used in investing activities, including acquisitions, capital expenditures, and investment purchases and sales.',
    values: [-19.675, -9.83, 7.375, -10.566, -20.421, -52.228, null],
  },
  {
    label: 'Purchase/Sale of business',
    desc: 'Net cash used for business acquisitions. FY21 includes the $8.5B Mellanox acquisition. FY26 includes a $13.0B acquisition.',
    values: [-8.524, -0.263, -0.049, -0.083, -1.007, -14.535, null],
    indent: 1,
  },
  {
    label: 'Purchase/Sale of investments',
    desc: 'Net purchases and sales of marketable debt and equity securities, including available-for-sale debt securities and equity investments at fair value.',
    values: [-9.989, -8.567, 9.257, -9.29, -16.2, -31.651, null],
    indent: 1,
  },
  {
    label: 'Capital expenditures',
    desc: 'Cash paid for property, equipment, and other productive assets including data center infrastructure.',
    values: [-1.128, -0.976, -1.833, -1.069, -3.236, -6.042, null],
    indent: 1,
  },
  {
    label: 'Other investing cash flow items',
    desc: 'Other investing activities not classified above.',
    values: [-0.034, -0.024, 0.0, -0.124, 0.022, 0.0, null],
    indent: 1,
  },
  {
    label: 'Financing activities',
    desc: 'Net cash used in financing activities, including share repurchases, dividends, and debt issuance and repayment.',
    values: [3.804, 1.865, -11.617, -13.633, -42.359, -48.474, null],
  },
  {
    label: 'Issuance/Retirement of stocks',
    desc: 'Net of share repurchases, tax withholding on RSU settlements, and proceeds from employee stock plans. FY25 and FY26 repurchases exceeded $33B and $40B respectively as NVIDIA returned AI-driven cash flows to shareholders.',
    values: [-0.942, -1.623, -11.159, -11.913, -40.146, -47.39, null],
    indent: 1,
  },
  {
    label: 'Issuance/Retirement of debt',
    desc: 'Net of long-term debt proceeds and repayments. FY21–FY22 reflect $5.0B note issuances; FY24–FY25 include $1.25B annual repayments.',
    values: [4.968, 3.977, 0.0, -1.25, -1.25, 0.0, null],
    indent: 1,
  },
  {
    label: 'Cash dividends paid',
    desc: 'Cash dividends paid to common shareholders.',
    values: [-0.395, -0.399, -0.398, -0.395, -0.834, -0.974, null],
    indent: 1,
  },
  {
    label: 'Other financing cash flow items',
    desc: 'Other financing activities including payments for debt issuance costs and other items.',
    values: [0.173, -0.09, -0.06, -0.075, -0.129, -0.11, null],
    indent: 1,
  },
  {
    label: 'Free cash flow',
    desc: 'Operating cash flow minus capital expenditures.',
    values: [4.694, 8.132, 3.808, 27.021, 60.853, 96.676, 178.93],
  },
];

export const offBalanceSheetCommitments = {
  asOf: 'October 25, 2026 (Q3 FY27 10-Q)',
  columns: ['Total', 'FY27', 'FY28–31', 'FY32+'],
  rows: [
    {
      label: 'Supply & capacity',
      desc: 'Commitments to suppliers, primarily multi-year agreements for memory and manufacturing capacity for current and future architectures. The balance rose from $119B in Q1 to $279B in Q2 and $390B in Q3.\nNVIDIA says some of these agreements can be cancelled, rescheduled, or adjusted before firm orders are placed, though changes may carry extra costs.',
      values: ['-$390.0B', '-$69.0B', '-$313.0B', '-$8.0B'],
    },
    {
      label: 'Cloud service agreements',
      desc: 'Cloud capacity NVIDIA rents for its own R&D, including its Nemotron, Cosmos, and GR00T open models and autonomous vehicle software.',
      values: ['-$28.0B', '-$2.0B', '-$24.0B', '-$2.0B'],
    },
    {
      label: 'Leases not yet commenced',
      desc: 'Signed data center leases with terms of up to 20 years, expected to begin between Q4 FY27 and FY33. NVIDIA says they may be assigned to third parties, and the $20B of third-party leases that Q2 reported separately appear to be included here.\nBecause the leases have not commenced, they are not yet recognized as lease liabilities.',
      values: ['-$74.0B', '—', '-$11.0B', '-$63.0B'],
    },
    {
      label: 'Equity investments',
      desc: 'Committed but unfunded investments in private companies, subject to contingencies.\nInvestments already made sit on the balance sheet as $48.9B of marketable equity and $65.5B of non-marketable securities, and are not included here.',
      values: ['-$20.0B', '-$5.0B', '-$15.0B', '—'],
    },
    {
      label: 'Capital expenditures',
      desc: 'Obligations for data center equipment and infrastructure used in engineering and manufacturing.',
      values: ['-$6.0B', '-$6.0B', '—', '—'],
    },
    {
      label: 'Neocloud agreements',
      desc: 'AI clouds buy NVIDIA systems and NVIDIA commits to rent capacity back, which the clouds can stop providing and sell to third parties at better rates. The commitments take effect only if the clouds secure financing and the capacity is accepted, and NVIDIA may share in their revenue.\nThe filing lists this outside its $518B commitments table, as an additional commitment. Q2 called these AI cloud agreements.',
      values: ['-$32.0B', '—', '-$24.0B', '-$8.0B'],
    },
    {
      label: 'SB Energy guarantees (OpenAI)',
      desc: 'Credit support for the lease and power payments owed by an OpenAI affiliate on about 4.25 GW of data center capacity across nine buildings at SB Energy’s PORTS campus in Pike County, Ohio. Each building’s guarantee takes effect when it is ready for service, the first in FY29, and declines over its 20-year lease. NVIDIA also holds an option to back about 3.8 GW more.',
      values: ['≤-$105.0B', '—', '—', '—'],
    },
    {
      label: 'Power & systems guarantees',
      desc: 'Guarantees, entered in Q3 FY27, for two special purpose entities that build power infrastructure or buy GPU systems and lease them to a third party over 5 to 20 years. NVIDIA pays if the counterparty defaults, up to a cap, and may take over the lease, power agreement, or GPU systems. The 10-Q does not name the entities or the third party.',
      values: ['≤-$9.5B', '—', '—', '—'],
    },
    {
      label: 'Land, power & shell guarantees',
      desc: 'Guarantees of select AI cloud partners’ data center lease payments if they default. Maximum exposure falls as partners pay down their leases over 5 to 7 years.',
      values: ['≤-$3.5B', '—', '—', '—'],
    },
    {
      label: 'Total',
      values: ['≤-$668.0B', '-$82.0B', '-$387.0B', '-$81.0B'],
    },
  ],
};

export const debtFundedDemand = {
  columns: ['Debt', 'Fiscal years', 'Status', 'NVIDIA link'],
  rows: [
    {
      label: 'CoreWeave',
      desc: 'GPU-backed delayed-draw term loans: $2.3B (FY24, the first collateralized by NVIDIA H100s), $7.5B (FY25), $2.6B (FY26), and $8.5B, $3.1B, $2.6B, and $4.35B (FY27). The $4.35B is a six-year investment-grade loan to a special purpose vehicle, secured by about 60,000 NVIDIA GPUs at Core Scientific’s Dalton, Georgia site and by a Meta contract, which priced on December 3, 2026. Senior notes and convertibles: $6.34B (FY26) and $9.95B (FY27).\nNVIDIA owns about 11% of CoreWeave and has agreed to buy any CoreWeave capacity that goes unsold through April 2032, worth at least $6.3B. Some notes refinanced earlier debt. CoreWeave’s $3B share sale to Jane Street on December 7, 2026 is equity and is not counted.',
      values: ['$47.2B', 'FY24–27', 'Closed', '~11% stake'],
    },
    {
      label: 'Nebius',
      desc: 'Convertible notes of $2.75B (FY26), $4.0B (FY27), and $5.75B (FY27), a $0.775B GPU-backed facility (FY27), and a $3.5B 364-day senior secured facility from Citi for GPUs and data centers, signed on October 22, 2026 (FY27).',
      values: ['$16.8B', 'FY26–27', 'Closed', '—'],
    },
    {
      label: 'xAI',
      desc: 'Notes and term loans of $5.0B (FY26). Apollo provided $3.5B to Valor Compute Infrastructure, which leases NVIDIA GB200 systems to xAI (FY26), and lent $3.4B to a second chip-leasing vehicle (FY27).\nNVIDIA is an anchor limited partner in Valor Compute Infrastructure, and its xAI investment became a SpaceX stake after the merger.',
      values: ['$11.9B', 'FY26–27', 'Closed', 'Anchor LP'],
    },
    {
      label: 'Firmus',
      desc: 'A $10.0B facility from Blackstone and Coatue for NVIDIA-based AI factories in Australia (FY27). The facility is committed, and the amount drawn is not disclosed. Firmus withdrew its planned ASX listing in October 2026 and is seeking $3B of private equity, debt, and customer prepayments. A proposed $1.5B bond for GPUs in Batam, Indonesia had not priced by December 8, 2026 and is not counted.',
      values: ['$10.0B', 'FY27', 'Committed', '—'],
    },
    {
      label: 'Nscale',
      desc: 'A $1.4B delayed-draw term loan (FY27), $3.05B of term loans for Texas and North Carolina sites (FY27) to deploy Blackwell and Rubin systems, a $0.332B Macquarie loan to buy GPUs for Iceland (FY27), and a $0.9B revolving credit facility (FY27), all from Nscale’s registration statement.\nA $0.725B data center construction loan in Norway is not counted, nor are about $2.54B of short-term Dell equipment leases that the GPU loans may repay, nor the third-party part of its convertible notes, which convert into shares at the IPO. Nscale postponed that IPO to 2027 on December 3, 2026.',
      values: ['$5.68B', 'FY27', 'Closed', '—'],
    },
    {
      label: 'IREN',
      desc: 'A $3.645B investment-grade GPU financing tied to its Microsoft contract (FY27) and a $0.363B equipment financing led by Wingspire on GPU servers already deployed, closed on October 28, 2026 (FY27).',
      values: ['$4.0B', 'FY27', 'Closed', '—'],
    },
    {
      label: 'Lambda',
      desc: 'A $0.5B GPU-backed loan (FY25), a revolver of $0.275B (FY26) upsized by $0.725B (FY27), a $0.926B term loan B (FY27), and a $1.008B delayed-draw term loan for Microsoft deployments (FY27).',
      values: ['$3.4B', 'FY25–27', 'Closed', '—'],
    },
    {
      label: 'Zankore',
      desc: 'A $3.1B loan from Citi, ING, Natixis, QNB, and UOB to buy NVIDIA chips in Indonesia, signed with the underwriters in September 2026 (FY27). Bloomberg reported on December 3, 2026 that syndication had stalled, because Zankore had not approved the final financial model and the banks want US export clearance for the chips. NVIDIA’s backstop, a six-year agreement to buy unsold compute of up to 100MW, also had terms still open.',
      values: ['$3.1B', 'FY27', 'Stalled', 'Backstop'],
    },
    {
      label: 'Crusoe',
      desc: 'A $0.225B credit facility for NVIDIA GPUs (FY26) and a $0.75B facility from Brookfield (FY26).',
      values: ['$1.0B', 'FY26', 'Closed', '—'],
    },
    {
      label: 'SpaceX / SpaceXAI',
      desc: 'A master lease of NVIDIA Vera Rubin GPUs, signed as a $40B binding commitment on October 26, 2026, and funded by $44B of senior and subordinated notes that Apollo and Goldman Sachs priced on November 20, 2026 (FY27). The definitive lease, signed on December 1, 2026, covers up to $51.3B of GPU pods, of which $43.6B is financed at 8.28% over about five years and about $7.7B is SpaceX’s own initial rent. BlackRock, Goldman Sachs Asset Management, and KKR anchored the notes. Leasing starts in the first half of 2027.\nNVIDIA holds SpaceX shares, which became its largest investment after its xAI stake converted.',
      values: ['$43.6B', 'FY27', 'Signed', 'Equity stake'],
    },
    {
      label: 'Volta Infrastructure',
      desc: 'A $3.71B GPU-backed term loan for about 36,000 NVIDIA GPUs in Norway that serve Anthropic, arranged by JPMorgan and Goldman Sachs with Apollo as anchor and priced in October 2026 (FY27). A further $1.3B in the same package funds a data center lease and is not counted.',
      values: ['$3.7B', 'FY27', 'Priced', '—'],
    },
    {
      label: 'Mistral AI',
      desc: 'Mistral’s first debt raise, $0.83B from seven banks including Bpifrance, BNP Paribas, and HSBC, for 13,800 NVIDIA GB300 GPUs at a data center south of Paris, announced on March 30, 2026 (FY27).',
      values: ['$0.83B', 'FY27', 'Closed', '—'],
    },
    {
      label: 'Core42 (G42)',
      desc: 'Two HSBC structured trade finance facilities of $0.24B (February 2026) and $0.31B (May 2026) for AI cloud and compute deployments in the US and Europe (FY27). The filings do not name the chip vendor.',
      values: ['$0.55B', 'FY27', 'Closed', '—'],
    },
    {
      label: 'GMI Cloud',
      desc: 'A NT$14.05B (about $0.445B) syndicated facility led by CTBC Bank, backed by compute sales contracts, for about 7,000 NVIDIA GB300 GPUs in Taiwan, closed on October 1, 2026 (FY27). Banks offered about NT$30B, but only the closed facility is counted.',
      values: ['$0.45B', 'FY27', 'Closed', 'NVIDIA partner'],
    },
    {
      label: 'Sharon AI',
      desc: 'A $0.356B GPU-backed facility from Goldman Sachs and private credit funds at a 9.95% fixed rate, announced on October 1, 2026 (FY27), the first of a planned series to fund over 68,000 NVIDIA GPUs by mid-2027.',
      values: ['$0.36B', 'FY27', 'Closed', '—'],
    },
    {
      label: 'Humain',
      desc: 'A GPU financing facility of up to SAR 1.1B (about $0.293B) from Saudi Arabia’s National Infrastructure Fund for about 25MW of GPUs, signed on November 8, 2026 (FY27). A second SAR 1.4B facility signed the same day funds substations and grid connections and is not counted.',
      values: ['$0.29B', 'FY27', 'Signed', '—'],
    },
    {
      label: 'Smaller GPU loans',
      desc: 'HIVE’s BUZZ HPC borrowed about $0.129B at 9% against 2,303 NVIDIA GB200 GPUs contracted to Cohere (October 27, 2026), and NexGen Cloud borrowed $0.106B from USD.AI, Silver Point, and Victory Park against 1,728 NVIDIA HGX B300 GPUs in Finland (October 29, 2026), and Corvex closed a $0.038B GPU-backed facility from USD.AI (November 16, 2026). All are FY27.',
      values: ['$0.27B', 'FY27', 'Closed', '—'],
    },
    {
      label: 'Naver Cloud (Brookfield)',
      desc: 'About KRW 10.7T of debt, roughly $7.3B, for a Brookfield vehicle that will own NVIDIA Blackwell and Rubin systems and lease them to Naver. KB Kookmin Bank was mandated on November 1, 2026, and the loan had not been signed by December 8, 2026, so it is not counted.\nNVIDIA bought 4.13% of Naver for $1.0B in a placement that closed on November 6, 2026.',
      values: ['$7.3B', 'FY27?', 'Mandated', '4.13% stake'],
    },
    {
      label: 'Total',
      values: ['$160.4B', '', '$153.1B counted', ''],
    },
  ],
};

export const circularOutflowYears = [
  'FY21',
  'FY22',
  'FY23',
  'FY24',
  'FY25',
  'FY26',
  'FY27E',
];

export const circularOutflowLines = [
  {
    label: 'Equity stakes',
    desc: 'Cash paid for equity in other companies, such as AI model makers, AI clouds, and infrastructure financiers.\nFY21 and FY22 are “Investments and other, net”, the only line the filings give for those years. FY26 adds the $5.0B Intel stake to $17.5B of private equity purchases. FY27E is $58.1B of equity purchases in the first nine months, the $5.0B of equity investments committed for the rest of the year as of October 25, 2026, and the $11.0B of new investments made or committed from then through December 7, 2026, which matches the Naver and Anthropic placements.',
    values: [0.034, 0.024, 0.085, 0.862, 1.486, 22.502, 74.1],
  },
  {
    label: 'Acquisitions',
    desc: 'Cash paid to buy companies, net of the cash they held. FY21 is almost entirely Mellanox, whose revenue NVIDIA consolidates after the deal.\nFY27E is the first nine months only, because NVIDIA does not disclose acquisition commitments.',
    values: [8.524, 0.263, 0.049, 0.083, 1.007, 1.535, 3.031],
  },
  {
    label: 'Groq license',
    desc: 'Payments for the non-exclusive license agreement with Groq, Inc. FY26 was reported in investing activities, and the first-half FY27 payment was reported in financing activities. No payment was made in Q3 FY27.',
    values: [0, 0, 0, 0, 0, 13.0, 2.944],
  },
  {
    label: 'Corporate bonds',
    desc: 'The yearly increase in NVIDIA’s holdings of corporate debt securities, from the fair value tables in its 10-Ks. Years when holdings fell count as zero. The filings do not name the issuers beyond “highly-rated corporations and financial institutions”, so this counts all corporate bonds as an upper bound.\nHoldings were $0.59B (FY20), $4.44B (FY21), $9.97B (FY22), $4.80B (FY23), $10.15B (FY24), $18.53B (FY25), $15.50B (FY26), and none as of October 25, 2026. FY27E instead counts the $3.47B of debt securities convertible into publicly held equity that NVIDIA held at the end of Q3 FY27, which the filing does not attribute to issuers. Treasury and agency bonds and money market funds are excluded.',
    values: [3.852, 5.53, 0, 5.355, 8.374, 0, 3.471],
  },
  {
    label: 'Third-party debt',
    desc: 'Debt that lenders provided to customers to buy NVIDIA hardware, placed in the fiscal year each deal closed or was signed. It counts GPU-backed loans and the corporate debt of AI clouds and AI labs, which is spent mostly on compute.\nData center construction debt (such as Stargate sites and Meta’s Hyperion) and hyperscaler bonds (such as Oracle’s) are excluded, because the tenant or issuer buys GPUs separately. Facility sizes are counted, not amounts drawn. FY27E covers deals signed or priced through December 8, 2026, including SpaceX’s $43.6B GPU lease financing.',
    values: [0, 0, 0, 2.3, 8.0, 21.44, 121.43],
  },
];

export const circularOutflowYearDetails: Record<string, string> = {
  FY21: 'Acquisitions are almost entirely Mellanox. Equity stakes are “Investments and other, net”, because the filing does not report equity purchases separately.',
  FY22: 'Equity stakes are “Investments and other, net”, because the filing does not report equity purchases separately.',
  FY23: 'Equity stakes are purchases of non-marketable equity securities. Corporate bond holdings fell this year, so corporate bonds count as zero.',
  FY24: 'Equity stakes are purchases of non-marketable equity securities. Third-party debt is CoreWeave’s $2.3B facility from August 2023, the first collateralized by NVIDIA H100s.',
  FY25: 'Equity stakes are purchases of non-marketable equity securities. Third-party debt is CoreWeave’s $7.5B facility from May 2024 and Lambda’s $0.5B GPU-backed loan from April 2024.',
  FY26: 'Equity stakes are $17.50B of non-marketable equity purchases plus the $5.00B Intel stake. Other public equity bought this year is mixed with debt securities in the filing and is not counted. Third-party debt is $6.6B of GPU-backed loans (Valor Compute Infrastructure for xAI $3.5B, CoreWeave $2.6B, Lambda $0.3B, Crusoe $0.2B) plus $14.8B of AI cloud and AI lab corporate debt (CoreWeave notes and convertibles $6.3B, xAI $5.0B, Nebius $2.75B, Crusoe $0.75B). Corporate bond holdings fell this year, so corporate bonds count as zero.',
  FY27E:
    'Equity stakes are $58.10B paid in the first nine months, of which the 10-Q puts $46.44B of net additions into non-marketable securities, plus $5.00B committed for the rest of the year as of October 25, 2026, and $11.00B of new investments made or committed after the quarter through December 7, 2026. The 10-Q calls the $11.00B new, so it is added to the earlier commitments rather than netted against them, and it matches the $1.00B Naver and $10.00B Anthropic placements. Acquisitions and the Groq payment cover the first nine months only. Corporate bonds are the $3.47B of debt convertible into public equity that NVIDIA held on October 25, 2026, when it held no other corporate bonds. Third-party debt runs through December 8, 2026: $96.8B of GPU-backed loans and leases (SpaceX $43.6B, CoreWeave $18.55B, Firmus $10.0B, Nscale $4.78B, IREN $4.0B, Volta $3.7B, xAI vehicle $3.4B, Zankore $3.1B, Lambda $2.7B, Mistral $0.83B, Nebius $0.8B, GMI Cloud $0.45B, Sharon AI $0.36B, Humain $0.29B, BUZZ HPC $0.13B, NexGen Cloud $0.11B, Corvex $0.04B) plus $24.65B of AI cloud corporate debt (Nebius $13.25B, CoreWeave $9.95B, Nscale $0.9B, Core42 $0.55B). Zankore’s $3.1B loan is counted although its syndication has stalled. Naver’s mandated $7.3B financing is not counted.',
};

export const reverseDcfInputs = {
  sharesOutstanding: 24.15,
  sharesSource: 'stockanalysis.com, November 2026',
  netCash: 21.14,
  netCashSource:
    '$53.51B of cash, cash equivalents, and marketable debt securities minus $32.37B of debt, Q3 FY27 earnings release',
};

export const circularFinancingDeals = {
  columns: ['Amount', 'Fiscal year', 'Type', 'GPU buyer?'],
  rows: [
    {
      label: 'OpenAI',
      desc: 'NVIDIA’s $30.0B share of OpenAI’s $122B round, which closed on March 31, 2026.\nThis is separate from the September 2025 letter of intent to invest up to $100B, which was never funded and is listed below as not counted.',
      values: ['$30.0B', 'FY27', 'Equity', 'Yes'],
    },
    {
      label: 'Groq',
      desc: 'A non-exclusive license and hiring deal with total consideration of $17.0B: $13.0B paid at closing in December 2025 (investing activities) and $2.94B paid in the first half of FY27 (financing activities), with the rest due within a year.',
      values: ['$15.94B', 'FY26–27', 'License', 'No'],
    },
    {
      label: 'Anthropic',
      desc: 'About 120.5M Class N shares, or $10.0B at the $83 IPO price, bought in the $26.0B private placement that closed on November 20, 2026, right after Anthropic’s IPO (FY27). The other buyers were AMD, Broadcom, Google, Micron, Microsoft, and TSMC Partners. Anthropic’s 8-K names NVIDIA as a buyer but does not give each buyer’s amount. Anthropic rents NVIDIA capacity through cloud providers.\nNVIDIA committed up to $10B to Anthropic in November 2025, and any part funded in FY26 sits in the unattributed private stakes below, so the two rows may overlap.',
      values: ['$10.0B', 'FY27', 'Equity', 'Yes'],
    },
    {
      label: 'xAI',
      desc: 'NVIDIA invested in xAI’s round that closed on January 6, 2026. Bloomberg reported up to $2B through a special purpose vehicle, while later reports put it at $10B, and xAI did not disclose NVIDIA’s share. The stake later converted into SpaceX shares.',
      values: ['$2.0–10.0B', 'FY26', 'Equity', 'Yes'],
    },
    {
      label: 'Mellanox',
      desc: 'NVIDIA acquired Mellanox in April 2020 for about $7B in deal value. The amount shown is FY21’s net cash paid for acquisitions, which is almost entirely Mellanox. NVIDIA consolidates Mellanox’s revenue after the deal.',
      values: ['$8.52B', 'FY21', 'Acquisition', 'n/a'],
    },
    {
      label: 'Intel',
      desc: 'A $5.0B purchase of Intel common stock at $23.28 a share, completed in December 2025, alongside a product partnership. NVIDIA sold about a quarter of the shares in Q3 FY27.',
      values: ['$5.0B', 'FY26', 'Equity', 'No'],
    },
    {
      label: 'Suppliers',
      desc: 'Equity in companies that supply NVIDIA rather than buy from it: Coherent $2.0B and Lumentum $2.0B (March 2026), Marvell $2.0B of convertible preferred stock (March 2026), and Corning $0.5B of pre-funded warrants (May 2026). NVIDIA also has multi-billion purchase commitments to Coherent and Lumentum. Marvell agreed in November 2026 to buy Lumentum in an all-stock deal, which would turn the Lumentum stake into Marvell stock.',
      values: ['$6.5B', 'FY27', 'Equity', 'No'],
    },
    {
      label: 'CoreWeave',
      desc: 'A $2.0B purchase of CoreWeave stock at $87.20 a share on January 26, 2026, the first day of FY27. CoreWeave runs its cloud on NVIDIA hardware.',
      values: ['$2.0B', 'FY27', 'Equity', 'Yes'],
    },
    {
      label: 'Nebius',
      desc: 'A $2.0B purchase of pre-funded warrants at $94.94 a share in March 2026. Nebius is building a Rubin-based cloud.',
      values: ['$2.0B', 'FY27', 'Equity', 'Yes'],
    },
    {
      label: 'SB Energy',
      desc: 'A $1.5B equity investment committed in August 2026 alongside the guarantees for OpenAI’s Ohio campus, which will exclusively host NVIDIA AI infrastructure. A further $1.5B placement at the IPO price is in SB Energy’s registration statement but settles only with the stalled IPO, so it is listed below as not counted.',
      values: ['$1.5B', 'FY27', 'Equity', 'Indirect'],
    },
    {
      label: 'Nscale',
      desc: 'NVIDIA’s $1.0B subscription to Nscale’s convertible notes on September 15, 2026, per Nscale’s registration statement. Nscale is an AI cloud built on NVIDIA hardware, and NVIDIA also rents $1.2B of its capacity and guarantees $0.86B of one of its leases. A second $1.0B purchase is listed below as not counted.',
      values: ['$1.0B', 'FY27', 'Equity', 'Yes'],
    },
    {
      label: 'Reflection AI',
      desc: 'A reported investment of about $0.8B in Reflection AI’s $2B round in October 2025.',
      values: ['$0.8B', 'FY26', 'Equity', 'Unclear'],
    },
    {
      label: 'SpaceX',
      desc: 'About 7.7M SpaceX shares bought in Q3 FY27, disclosed in NVIDIA’s November 2026 13F filing and valued at roughly $1.1B. SpaceX rents NVIDIA GPUs through the $43.6B lease financing in the debt table.',
      values: ['$1.1B', 'FY27', 'Equity', 'Yes'],
    },
    {
      label: 'Naver',
      desc: 'A $1.0B private placement for 4.13% of Naver, tied to a joint AI factory, which closed on November 6, 2026. Naver rents NVIDIA systems through a Brookfield vehicle.',
      values: ['$1.0B', 'FY27', 'Equity', 'Yes'],
    },
    {
      label: 'Smaller acquisitions',
      desc: 'FY25: Run:ai ($0.7B), Deci ($0.3B), and OctoAI (about $0.25B), whose reported deal values exceed net cash paid because part was paid in stock or offset by cash acquired. FY26: Gretel, Lepton AI (an NVIDIA GPU cloud), CentML, and Enfabrica, which was structured as a license and hiring deal paid in cash and stock. FY27: Illumex, Kumo, and others, plus $2.72B paid in Q3 FY27 that NVIDIA has not attributed to a named deal. FY22–FY24 deals were small.',
      values: ['$5.97B', 'FY22–27', 'Acquisition', 'Mostly n/a'],
    },
    {
      label: 'Unattributed private stakes',
      desc: 'The part of the filed equity totals that no reported deal explains: FY21–FY25 private stakes ($2.49B), FY26 non-marketable purchases not explained by xAI and Reflection AI ($6.7B–$14.7B, which likely includes some of NVIDIA’s Anthropic commitment of up to $10B), and the first nine months of FY27 ($14.0B). The range moves with the disputed xAI amount.',
      values: ['$23.2–31.2B', 'FY21–27', 'Equity', 'Unknown'],
    },
    {
      label: 'Unattributed commitments',
      desc: 'Equity investments NVIDIA had committed to make in the rest of FY27 as of October 25, 2026, in a frontier lab, infrastructure financiers, and other private companies, subject to contingencies, per the Q3 FY27 10-Q. The filing does not name them, and it lists the Naver and Anthropic placements separately as new investments made after the quarter.',
      values: ['$5.0B', 'FY27', 'Equity', 'Unknown'],
    },
    {
      label: 'Total counted',
      values: ['$129.5B', 'FY21–27', '', ''],
    },
    {
      label: 'Not counted: Synopsys and Nokia',
      desc: 'Synopsys $2.0B at $414.79 a share (December 2025) and Nokia $1.0B at $6.01 a share (November 2025). Both are public stakes whose cash is mixed with debt securities in the FY26 cash flow statement, so the chart leaves them out. Nokia adopts NVIDIA’s Aerial RAN, and Synopsys says it has no commitment to buy GPUs. NVIDIA sold more than half of its Nokia stake in Q3 FY27.',
      values: ['$3.0B', 'FY26', 'Equity', 'Partly'],
    },
    {
      label: 'Not counted: Hugging Face',
      desc: 'An acquisition for about $11.9B plus up to $1.0B of retention awards, signed in September 2026 and expected to close in the first half of calendar 2027. The Department of Justice opened an inquiry into the deal on October 28, 2026.',
      values: ['$11.9B', 'FY28?', 'Acquisition', 'Unclear'],
    },
    {
      label: 'Not counted: options and intentions',
      desc: 'The unfunded OpenAI letter of intent for up to $100B (September 2025), an IREN option for up to $2.1B (May 2026), the unexercised $2.7B of Corning warrants, SB Energy’s second $1.5B placement, which settles only with its IPO, a second $1.0B Nscale purchase that was due in November 2026 and was still reported as delayed on December 5, 2026, and a reported $2.5B investment in Thinking Machines Lab that has not been confirmed. NVIDIA also joined a Cohere round in October 2026 without disclosing its amount.',
      values: ['Up to $109.8B', '—', 'Mixed', 'Mostly yes'],
    },
  ],
};

const financials: SoftwareFinancials = {
  guidanceYears: ['FY27E'],
  estimateNote:
    'FY27E revenue and EPS are consensus analyst estimates from stockanalysis.com (39 analysts, 18 November 2026, after the Q3 report). Operating income and free cash flow are MarketScreener consensus (63 analysts, November 2026). Net income multiplies consensus EPS by Q3 diluted shares of 24.19B. NVIDIA guides Q4 revenue to $130.0B ±3%, and nine-month revenue plus that guidance is consistent with the consensus. P/E and P/FCF recalculate from the adjusted price.',
  criticalMetrics: [
    {
      label: 'P/E ratio',
      desc: 'Price at fiscal year-end divided by GAAP diluted EPS.',
      values: [
        42.0, 50.2, 21.5, 52.0, 74.8, 62.6, 114.6, 51.6, 40.8, 39.0, 16.1,
      ],
      format: { decimals: 1 },
      invertColor: true,
      median10y: 50.9,
      guidanceCount: 1,
      yearNotes: {
        FY23: 'Elevated due to ARM acquisition termination charge and gaming downturn compressing EPS.',
        FY27E:
          'Calculated from $155.46 divided by consensus diluted EPS of $9.65.',
      },
    },
    {
      label: 'P/FCF ratio',
      desc: 'Price at fiscal year-end divided by free cash flow per share.',
      values: [
        42.8, 49.8, 27.0, 31.3, 65.5, 71.6, 122.1, 53.4, 47.6, 47.8, 21.0,
      ],
      format: { decimals: 1 },
      invertColor: true,
      median10y: 49.8,
      guidanceCount: 1,
      yearNotes: {
        FY27E:
          'Calculated from $155.46 divided by consensus FCF per share of $7.41 (FCF $178.9B / ~24.15B shares).',
      },
    },
    {
      label: 'PEG ratio',
      desc: 'Forward P/E divided by the trailing EPS growth rate.',
      values: [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        0.16,
        0.34,
        0.58,
        0.17,
      ],
      format: { decimals: 2 },
      invertColor: true,
      median10y: 0.31,
      guidanceCount: 1,
      yearNotes: {
        FY27E:
          'Calculated from the forward P/E of 16.1 divided by the FY26-to-FY27 EPS growth rate of 96.9%.',
      },
    },
  ],
  keyMetrics: [
    {
      label: 'Diluted EPS',
      values: [
        0.064, 0.12, 0.17, 0.11, 0.17, 0.39, 0.17, 1.19, 2.94, 4.9, 9.65,
      ],
      format: { prefix: '$', decimals: 2 },
      median10y: 0.17,
      guidanceCount: 1,
      yearNotes: {
        FY27E:
          'Consensus analyst estimate (39 analysts, stockanalysis.com, 18 November 2026). Q2 and Q3 diluted EPS were $2.46 and $2.70.',
      },
    },
    {
      label: 'Free cash flow per share',
      values: [
        0.063, 0.12, 0.13, 0.18, 0.19, 0.32, 0.15, 1.08, 2.5, 3.98, 7.41,
      ],
      format: { prefix: '$', decimals: 2 },
      median10y: 0.19,
      guidanceCount: 1,
      yearNotes: {
        FY27E:
          'Derived from consensus FCF of $178.9B divided by ~24.15B diluted shares. Free cash flow in the first nine months was $113.7B.',
      },
    },
    {
      label: 'ROE %',
      values: [28.9, 40.8, 44.3, 22.9, 25.7, 36.7, 19.8, 69.2, 91.9, 76.3],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 37.5,
    },
    {
      label: 'ROIC %',
      values: [22.6, 27.1, 31.1, 16.2, 15.1, 22.1, 10.6, 45.3, 65.3, 58.1],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 22.4,
    },
    {
      label: 'Debt to equity ratio',
      values: [0.31, 0.22, 0.18, 0.14, 0.18, 0.44, 0.54, 0.26, 0.13, 0.07],
      format: { decimals: 2 },
      invertColor: true,
      median10y: 0.22,
    },
    {
      label: 'Net margin %',
      values: [
        24.1, 31.4, 35.3, 25.6, 26.0, 36.2, 16.2, 48.9, 55.8, 55.6, 55.1,
      ],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 30.8,
      guidanceCount: 1,
      yearNotes: {
        FY27E:
          'Derived from net income of $233.4B (consensus EPS times 24.19B diluted shares) and consensus revenue of $423.9B.',
      },
    },
    {
      label: 'Free cash flow margin %',
      values: [
        21.7, 30.0, 26.8, 39.2, 28.1, 30.2, 14.1, 44.4, 46.6, 44.8, 42.2,
      ],
      format: { suffix: '%', decimals: 1 },
      deltaMode: 'add',
      median10y: 30.0,
      guidanceCount: 1,
      yearNotes: {
        FY27E:
          'Derived from consensus FCF of $178.9B and consensus revenue of $423.9B.',
      },
    },
    {
      label: 'Days sales outstanding',
      desc: 'Accounts receivable divided by revenue, multiplied by 365. Measures how many days of revenue are tied up in uncollected receivables.',
      values: [43.6, 47.6, 44.3, 55.4, 53.2, 63.1, 51.8, 59.9, 64.5, 65.0],
      format: { suffix: ' days', decimals: 1 },
      invertColor: true,
      deltaMode: 'add',
      median10y: 54.3,
    },
    {
      label: 'Cash earnings quality',
      desc: 'Operating cash flow divided by net income. Values above 1.0 indicate earnings are well-supported by cash generation; below 1.0 suggests accrual earnings exceed cash collected.',
      values: [1.0, 1.15, 0.9, 1.7, 1.34, 0.93, 1.29, 0.94, 0.88, 0.86],
      format: { decimals: 2 },
      median10y: 0.97,
    },
  ],
  revenueSection: {
    revenueDesc: 'Consolidated revenue from all market platforms.',
    operatingIncomeDesc:
      'Income from operations before interest and taxes. FY23 includes a $1.35B Arm acquisition termination charge.',
    netIncomeDesc:
      'GAAP net income. FY19 includes a tax benefit; FY23 depressed by Arm termination charge but partially offset by a tax benefit.',
    chartNote:
      'Revenue more than doubled in each of FY24 and FY25 as AI accelerator demand surged. FY23 operating income was depressed by the $1.35B Arm deal termination charge and a gaming revenue downturn. FY27E is consensus analyst estimate.',
  },
  revenue: [
    { year: 'FY17', revenue: 6.91, operatingIncome: 1.93, netIncome: 1.67 },
    { year: 'FY18', revenue: 9.71, operatingIncome: 3.21, netIncome: 3.04 },
    { year: 'FY19', revenue: 11.72, operatingIncome: 3.8, netIncome: 4.15 },
    { year: 'FY20', revenue: 10.92, operatingIncome: 2.85, netIncome: 2.8 },
    { year: 'FY21', revenue: 16.68, operatingIncome: 4.53, netIncome: 4.34 },
    { year: 'FY22', revenue: 26.91, operatingIncome: 10.04, netIncome: 9.74 },
    { year: 'FY23', revenue: 26.97, operatingIncome: 4.22, netIncome: 4.37 },
    { year: 'FY24', revenue: 60.92, operatingIncome: 32.97, netIncome: 29.76 },
    { year: 'FY25', revenue: 130.5, operatingIncome: 81.45, netIncome: 72.88 },
    {
      year: 'FY26',
      revenue: 215.94,
      operatingIncome: 130.39,
      netIncome: 120.06,
    },
    {
      year: 'FY27E',
      revenue: 423.85,
      operatingIncome: 279.67,
      netIncome: 233.4,
    },
  ],
  thesis: [
    'NVIDIA dominates the AI accelerator market with a vertically integrated platform spanning hardware (GPUs, networking) and software (CUDA, cuDNN, TensorRT), creating an ecosystem moat that locks in developers and enterprise customers.',
    'Data Center revenue has compounded at over 100% annually since FY24 as hyperscale cloud providers and enterprises invest in AI training and inference infrastructure, with each new GPU architecture sustaining pricing power.',
    'Free cash flow conversion is exceptional for a hardware company, consistently above 40% of revenue since FY24, because NVIDIA designs chips and outsources fabrication to TSMC, keeping capital expenditures below 3% of revenue.',
  ],
};

export default financials;
