import { EMOTION_INDICATORS, SENTIMENT_NEGATIVE, SENTIMENT_POSITIVE } from './constants.js';
import type { SentimentAnalysis } from './types.js';

/** Score exact matches with the sentiment and emotion word lists. */
export function analyzeSentiment(text: string): SentimentAnalysis {
  const words = text.toLowerCase().split(/\s+/);

  let positiveScore = 0;
  let negativeScore = 0;

  const emotions = {
    joy: 0,
    sadness: 0,
    anger: 0,
    fear: 0,
    surprise: 0,
    disgust: 0,
  };

  for (const word of words) {
    if (SENTIMENT_POSITIVE.has(word)) {
      positiveScore++;
    }
    if (SENTIMENT_NEGATIVE.has(word)) {
      negativeScore++;
    }

    for (const [emotion, indicators] of Object.entries(EMOTION_INDICATORS)) {
      if (indicators.includes(word)) {
        emotions[emotion as keyof typeof emotions]++;
      }
    }
  }

  const totalSentiment = positiveScore + negativeScore;
  let polarity: 'مثبت' | 'منفی' | 'خنثی' = 'خنثی';
  let score = 0;

  if (totalSentiment > 0) {
    score = (positiveScore - negativeScore) / totalSentiment;
    if (score > 0.1) {
      polarity = 'مثبت';
    } else if (score < -0.1) {
      polarity = 'منفی';
    }
  }

  const dominant_emotion = Object.entries(emotions).reduce(
    (max, [emotion, value]) => (value > max.value ? { emotion, value } : max),
    { emotion: 'joy', value: 0 },
  ).emotion;

  return {
    polarity,
    score,
    emotions,
    dominant_emotion,
  };
}
