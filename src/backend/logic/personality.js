// Converts quiz answers into RIASEC scores

const optionMap = {
  A: "R",
  B: "I",
  C: "A",
  D: "S",
  E: "E",
  F: "C"
};

export function calculateRiasecScores(quizAnswers = []) {
  const scores = {
    R: 0,
    I: 0,
    A: 0,
    S: 0,
    E: 0,
    C: 0
  };

  quizAnswers.forEach((answer) => {
    const code = optionMap[answer];
    if (code) scores[code]++;
  });

  return scores;
}
