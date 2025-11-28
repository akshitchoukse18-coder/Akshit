import { HistoricalTopicData } from '../types';

// IPMAT Indore Historical Trends (2019-2024 Estimates)
export const HISTORICAL_DATA: HistoricalTopicData[] = [
  // Quantitative Ability
  { 
    topic: 'Arithmetic', 
    section: 'QA', 
    avgWeightage: 32, 
    yearlyTrend: { '2019': 14, '2020': 12, '2021': 15, '2022': 13, '2023': 14, '2024': 15 } 
  },
  { 
    topic: 'Algebra', 
    section: 'QA', 
    avgWeightage: 28, 
    yearlyTrend: { '2019': 9, '2020': 10, '2021': 8, '2022': 11, '2023': 10, '2024': 12 } 
  },
  { 
    topic: 'Geometry', 
    section: 'QA', 
    avgWeightage: 12, 
    yearlyTrend: { '2019': 6, '2020': 5, '2021': 5, '2022': 4, '2023': 5, '2024': 5 } 
  },
  { 
    topic: 'Number System', 
    section: 'QA', 
    avgWeightage: 10, 
    yearlyTrend: { '2019': 4, '2020': 3, '2021': 4, '2022': 5, '2023': 4, '2024': 3 } 
  },
  { 
    topic: 'Modern Math', 
    section: 'QA', 
    avgWeightage: 10, 
    yearlyTrend: { '2019': 3, '2020': 4, '2021': 3, '2022': 3, '2023': 4, '2024': 4 } 
  },
  { 
    topic: 'Data Interpretation', 
    section: 'QA', 
    avgWeightage: 8, 
    yearlyTrend: { '2019': 5, '2020': 0, '2021': 5, '2022': 0, '2023': 2, '2024': 5 } 
  },

  // Verbal Ability
  { 
    topic: 'Reading Comprehension', 
    section: 'VA', 
    avgWeightage: 40, 
    yearlyTrend: { '2019': 12, '2020': 12, '2021': 15, '2022': 10, '2023': 12, '2024': 14 } 
  },
  { 
    topic: 'Grammar', 
    section: 'VA', 
    avgWeightage: 20, 
    yearlyTrend: { '2019': 8, '2020': 6, '2021': 5, '2022': 7, '2023': 8, '2024': 6 } 
  },
  { 
    topic: 'Vocabulary', 
    section: 'VA', 
    avgWeightage: 20, 
    yearlyTrend: { '2019': 6, '2020': 5, '2021': 7, '2022': 8, '2023': 6, '2024': 7 } 
  },
  { 
    topic: 'Verbal Logic', 
    section: 'VA', 
    avgWeightage: 20, 
    yearlyTrend: { '2019': 4, '2020': 7, '2021': 8, '2022': 5, '2023': 6, '2024': 5 } 
  },
];

export const getHistoricalWeightage = (topic: string): number => {
  const found = HISTORICAL_DATA.find(d => d.topic === topic);
  return found ? found.avgWeightage : 5; // Default low weight if unknown
};

export const getHistoricalTrend = (topic: string): Record<string, number> | null => {
    const found = HISTORICAL_DATA.find(d => d.topic === topic);
    return found ? found.yearlyTrend : null;
}
