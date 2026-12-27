import { FORMAL_INDICATORS, INFORMAL_INDICATORS, TECHNICAL_INDICATORS } from './constants.js';
import type { StyleAnalysis, TextStatistics } from './types.js';

/** Choose a writing style and tone from the share of indicator words. */
export function analyzeStyle(text: string, stats: TextStatistics): StyleAnalysis {
  const words = text.toLowerCase().split(/\s+/);

  let formalScore = 0;
  let technicalScore = 0;
  let informalScore = 0;

  for (const word of words) {
    if (FORMAL_INDICATORS.has(word)) {
      formalScore++;
    }
    if (TECHNICAL_INDICATORS.has(word)) {
      technicalScore++;
    }
    if (INFORMAL_INDICATORS.has(word)) {
      informalScore++;
    }
  }

  const totalWords = stats.totalWords || 1;
  const formalityScore = formalScore / totalWords;
  const technicalScoreNorm = technicalScore / totalWords;
  const informalityScore = informalScore / totalWords;

  let writingStyle: 'علمی' | 'ادبی' | 'روزنامه‌نگاری' | 'غیررسمی' | 'تکنیکال' = 'غیررسمی';
  let toneOfVoice: 'رسمی' | 'دوستانه' | 'حرفه‌ای' | 'عاطفی' | 'خشک' = 'دوستانه';

  if (technicalScoreNorm > 0.05) {
    writingStyle = 'تکنیکال';
    toneOfVoice = 'حرفه‌ای';
  } else if (formalityScore > 0.03) {
    writingStyle = 'علمی';
    toneOfVoice = 'رسمی';
  } else if (stats.averageWordLength > 6) {
    writingStyle = 'ادبی';
    toneOfVoice = 'عاطفی';
  } else if (informalityScore > 0.02) {
    writingStyle = 'غیررسمی';
    toneOfVoice = 'دوستانه';
  } else {
    writingStyle = 'روزنامه‌نگاری';
    toneOfVoice = 'خشک';
  }

  return {
    formalityScore,
    technicalScore: technicalScoreNorm,
    informalityScore,
    writingStyle,
    toneOfVoice,
  };
}
