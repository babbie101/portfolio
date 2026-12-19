const findings = [
  {
    glyph: "↗",
    label: "positive-ish particle",
    text: "The chart is both going up and a screenshot from last Tuesday. The lab accepts no responsibility for either fact."
  },
  {
    glyph: "✳",
    label: "meme in superposition",
    text: "This meme is simultaneously hilarious and concerning until someone explains the context in 14 replies."
  },
  {
    glyph: "≈",
    label: "vibes detected",
    text: "A confident post has entered the system. Confidence is not the same thing as evidence. Please hydrate."
  },
  {
    glyph: "…",
    label: "particle went to bed",
    text: "The anomaly has logged off. The most bullish move available may be getting eight hours of sleep."
  },
  {
    glyph: "∞",
    label: "infinite maybe",
    text: "The number is technically infinite, in the same way your unread tabs are technically a research library."
  }
];

const observeButton = document.querySelector("#observe-button");
const resultCard = document.querySelector("#result-card");
const resultGlyph = document.querySelector("#result-glyph");
const resultState = document.querySelector("#result-state");
const resultText = document.querySelector("#result-text");
const runNumber = document.querySelector("#run-number");
const observationCount = document.querySelector("#observation-count");
let observations = 0;
let previousFinding = -1;

function chooseFinding() {
  let nextFinding = Math.floor(Math.random() * findings.length);
  if (findings.length > 1 && nextFinding === previousFinding) {
    nextFinding = (nextFinding + 1) % findings.length;
  }
  previousFinding = nextFinding;
  return findings[nextFinding];
}

observeButton.addEventListener("click", () => {
  observations += 1;
  const finding = chooseFinding();

  resultCard.dataset.state = "observed";
  resultGlyph.textContent = finding.glyph;
  resultState.textContent = "OBSERVED (ALLEGEDLY)";
  resultText.textContent = `${finding.label}: ${finding.text}`;
  runNumber.textContent = `RUN ${String(observations).padStart(3, "0")}`;
  observationCount.textContent = String(observations).padStart(2, "0");
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
