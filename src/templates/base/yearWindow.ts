import type { SectionData } from './types';

export const MAX_REPORTED_YEARS = 10;

const isEstimateYear = (year: string) => /E$/.test(year);

function excessReportedYears(years: string[]): number {
  const reported = years.filter(y => !isEstimateYear(y)).length;
  return Math.max(0, reported - MAX_REPORTED_YEARS);
}

export function windowSectionYears(section: SectionData): SectionData {
  if (section.kind === 'multi') {
    const drop = excessReportedYears(section.years);
    if (!drop) return section;
    return {
      ...section,
      years: section.years.slice(drop),
      series: section.series.map(s => ({ ...s, values: s.values.slice(drop) })),
    };
  }
  if (section.kind === 'trends') {
    return {
      ...section,
      panels: section.panels.map(panel => {
        const drop = excessReportedYears(panel.years);
        if (!drop) return panel;
        return {
          ...panel,
          years: panel.years.slice(drop),
          values: panel.values.slice(drop),
          ...(panel.scenario && {
            scenario: {
              ...panel.scenario,
              values: panel.scenario.values.slice(drop),
            },
          }),
        };
      }),
    };
  }
  return section;
}
