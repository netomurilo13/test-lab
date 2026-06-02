export function analyzeFileContent(content: string): string {
  const technicalKeywords = ['swagger', 'API', 'endpoint', 'HTTP', 'JSON'];
  const jokeKeywords = ['joke', 'funny', 'humor', 'laugh', 'comedian'];

  const isTechnical = technicalKeywords.some(keyword => content.includes(keyword));
  const isJoke = jokeKeywords.some(keyword => content.includes(keyword));

  if (isTechnical && !isJoke) {
    return 'técnico';
  } else if (isJoke && !isTechnical) {
    return 'piada';
  } else {
    return 'indeterminado';
  }
}
