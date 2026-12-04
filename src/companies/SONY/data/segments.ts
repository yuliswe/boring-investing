import type { SegmentData } from '@/templates/SoftwareTemplate';

export type SonySegment = {
  year: string;
  gns: number;
  music: number;
  pictures: number;
  ets: number;
  iss: number;
  other: number;
};

export type SonyRegion = {
  year: string;
  japan: number;
  usa: number;
  europe: number;
  china: number;
  asiaPacific: number;
  other: number;
};

export type SonyGameSales = {
  year: string;
  digitalSoftware: number;
  networkServices: number;
  hardware: number;
};

const segments: SegmentData<SonySegment> & {
  operatingIncome: SonySegment[];
  regions: SonyRegion[];
  gameSales: SonyGameSales[];
} = {
  segments: [
    {
      year: 'FY16',
      gns: 1581.568,
      music: 630.767,
      pictures: 901.23,
      ets: 2358.402,
      iss: 659.779,
      other: 395.753,
    },
    {
      year: 'FY17',
      gns: 1848.298,
      music: 784.792,
      pictures: 1010.173,
      ets: 2582.813,
      iss: 726.892,
      other: 376.787,
    },
    {
      year: 'FY18',
      gns: 2224.622,
      music: 795.025,
      pictures: 985.27,
      ets: 2303.167,
      iss: 770.622,
      other: 317.695,
    },
    {
      year: 'FY19',
      gns: 1919.76,
      music: 838.592,
      pictures: 1010.714,
      ets: 1969.88,
      iss: 985.259,
      other: 241.766,
    },
    {
      year: 'FY20',
      gns: 2604.713,
      music: 927.25,
      pictures: 751.8,
      ets: 2016.887,
      iss: 937.859,
      other: 101.431,
    },
    {
      year: 'FY21',
      gns: 2674.356,
      music: 1100.532,
      pictures: 1236.399,
      ets: 2297.886,
      iss: 992.2,
      other: 100.844,
    },
    {
      year: 'FY22',
      gns: 3538.533,
      music: 1364.815,
      pictures: 1364.887,
      ets: 2436.739,
      iss: 1301.481,
      other: 95.524,
    },
    {
      year: 'FY23',
      gns: 4172.994,
      music: 1594.955,
      pictures: 1486.717,
      ets: 2414.946,
      iss: 1503.906,
      other: 86.519,
    },
    {
      year: 'FY24',
      gns: 4543.571,
      music: 1820.263,
      pictures: 1498.534,
      ets: 2362.838,
      iss: 1712.534,
      other: 97.177,
    },
    {
      year: 'FY25',
      gns: 4570.053,
      music: 2090.534,
      pictures: 1486.296,
      ets: 2184.815,
      iss: 2059.02,
      other: 88.902,
    },
  ],
  operatingIncome: [
    {
      year: 'FY16',
      gns: 135.553,
      music: 75.798,
      pictures: -80.521,
      ets: 115.925,
      iss: -7.811,
      other: -116.666,
    },
    {
      year: 'FY17',
      gns: 177.478,
      music: 127.786,
      pictures: 41.11,
      ets: 133.129,
      iss: 164.023,
      other: -87.613,
    },
    {
      year: 'FY18',
      gns: 311.092,
      music: 232.487,
      pictures: 54.599,
      ets: 76.508,
      iss: 143.874,
      other: -85.802,
    },
    {
      year: 'FY19',
      gns: 238.4,
      music: 142.345,
      pictures: 68.157,
      ets: 87.276,
      iss: 235.584,
      other: -53.987,
    },
    {
      year: 'FY20',
      gns: 341.718,
      music: 184.786,
      pictures: 79.851,
      ets: 127.859,
      iss: 145.884,
      other: -79.835,
    },
    {
      year: 'FY21',
      gns: 346.089,
      music: 210.933,
      pictures: 217.393,
      ets: 212.942,
      iss: 155.597,
      other: -90.708,
    },
    {
      year: 'FY22',
      gns: 250.006,
      music: 263.107,
      pictures: 119.255,
      ets: 179.461,
      iss: 212.214,
      other: -40.722,
    },
    {
      year: 'FY23',
      gns: 290.184,
      music: 301.662,
      pictures: 117.702,
      ets: 187.399,
      iss: 193.541,
      other: -55.233,
    },
    {
      year: 'FY24',
      gns: 414.819,
      music: 357.255,
      pictures: 117.284,
      ets: 190.926,
      iss: 261.147,
      other: -64.796,
    },
    {
      year: 'FY25',
      gns: 463.258,
      music: 446.986,
      pictures: 104.872,
      ets: 158.584,
      iss: 357.318,
      other: -83.511,
    },
    {
      year: 'FY26E',
      gns: 700,
      music: 445,
      pictures: 200,
      ets: 150,
      iss: 450,
      other: -75,
    },
  ],
  regions: [
    {
      year: 'FY16',
      japan: 1312.506,
      usa: 1673.768,
      europe: 1634.683,
      china: 557.995,
      asiaPacific: 866.712,
      other: 477.302,
    },
    {
      year: 'FY17',
      japan: 1404.384,
      usa: 1835.705,
      europe: 1841.457,
      china: 674.718,
      asiaPacific: 1024.179,
      other: 542.304,
    },
    {
      year: 'FY18',
      japan: 1317.076,
      usa: 1982.135,
      europe: 1862.166,
      china: 770.416,
      asiaPacific: 912.193,
      other: 546.993,
    },
    {
      year: 'FY19',
      japan: 1172.632,
      usa: 1864.39,
      europe: 1697.791,
      china: 845.235,
      asiaPacific: 892.026,
      other: 487.964,
    },
    {
      year: 'FY20',
      japan: 1300.945,
      usa: 2147.686,
      europe: 1817.854,
      china: 762.766,
      asiaPacific: 861.623,
      other: 442.796,
    },
    {
      year: 'FY21',
      japan: 1239.51,
      usa: 2766.021,
      europe: 1870.091,
      china: 771.006,
      asiaPacific: 1149.261,
      other: 600.813,
    },
    {
      year: 'FY22',
      japan: 1247.976,
      usa: 3401.402,
      europe: 2190.311,
      china: 855.437,
      asiaPacific: 1563.414,
      other: 837.301,
    },
    {
      year: 'FY23',
      japan: 1266.795,
      usa: 3751.239,
      europe: 2632.963,
      china: 1000.907,
      asiaPacific: 1659.776,
      other: 948.357,
    },
    {
      year: 'FY24',
      japan: 1322.209,
      usa: 4127.795,
      europe: 2630.934,
      china: 1244.115,
      asiaPacific: 1640.582,
      other: 1069.282,
    },
    {
      year: 'FY25',
      japan: 1333.202,
      usa: 4064.44,
      europe: 2826.805,
      china: 1428.677,
      asiaPacific: 1694.889,
      other: 1131.607,
    },
  ],
  gameSales: [
    {
      year: 'FY16',
      digitalSoftware: 525.683,
      networkServices: 189.241,
      hardware: 866.644,
    },
    {
      year: 'FY17',
      digitalSoftware: 762.22,
      networkServices: 270.972,
      hardware: 815.106,
    },
    {
      year: 'FY18',
      digitalSoftware: 1102.231,
      networkServices: 326.524,
      hardware: 795.867,
    },
    {
      year: 'FY19',
      digitalSoftware: 1010.296,
      networkServices: 337.265,
      hardware: 572.199,
    },
    {
      year: 'FY20',
      digitalSoftware: 1454.654,
      networkServices: 382.95,
      hardware: 767.109,
    },
    {
      year: 'FY21',
      digitalSoftware: 1424.459,
      networkServices: 409.355,
      hardware: 840.542,
    },
    {
      year: 'FY22',
      digitalSoftware: 1523.045,
      networkServices: 464.676,
      hardware: 1550.812,
    },
    {
      year: 'FY23',
      digitalSoftware: 1934.586,
      networkServices: 545.537,
      hardware: 1692.871,
    },
    {
      year: 'FY24',
      digitalSoftware: 2290.498,
      networkServices: 669.873,
      hardware: 1583.2,
    },
    {
      year: 'FY25',
      digitalSoftware: 2415.305,
      networkServices: 763.126,
      hardware: 1391.622,
    },
  ],
};

export default segments;
