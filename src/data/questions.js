export const QUESTIONS = [
  {
    text: "How do I want to start my morning?",
    options: [
      { label: "Coffee and go!", scores: { red: 2, yellow: 1 } },
      { label: "Music and slow vibes", scores: { blue: 1, green: 2 } },
      { label: "Checking messages", scores: { yellow: 2 } },
      { label: "Silence and deep breath", scores: { blue: 2, green: 1 } },
    ],
  },
  {
    text: "Perfect free day for me is...",
    options: [
      { label: "Adventure outside", scores: { red: 2, yellow: 1 } },
      { label: "Movies & chill", scores: { blue: 1, green: 1 } },
      { label: "Creating something new", scores: { yellow: 2, red: 1 } },
      { label: "Rest and reset", scores: { green: 2, blue: 1 } },
    ],
  },
  {
    text: "When I feel down, what helps me most?",
    options: [
      { label: "Talking to someone", scores: { green: 1, yellow: 1 } },
      { label: "Listening to music", scores: { blue: 2 } },
      { label: "Writing/reflecting", scores: { blue: 1, green: 1 } },
      { label: "Walking alone", scores: { green: 2 } },
    ],
  },
  {
    text: "A word that describes me best:",
    options: [
      { label: "Kind", scores: { green: 2 } },
      { label: "Bold", scores: { red: 2 } },
      { label: "Creative", scores: { yellow: 2 } },
      { label: "Calm", scores: { blue: 2 } },
    ],
  },
  {
    text: "If I repaint my room, I pick...",
    options: [
      { label: "Yellow", scores: { yellow: 2 } },
      { label: "Blue", scores: { blue: 2 } },
      { label: "Red", scores: { red: 2 } },
      { label: "Green", scores: { green: 2 } },
    ],
  },
  {
    text: "My social energy is usually...",
    options: [
      { label: "Super high!", scores: { red: 2, yellow: 1 } },
      { label: "Balanced", scores: { green: 2 } },
      { label: "Quiet but deep", scores: { blue: 2 } },
      { label: "Depends on the day", scores: { yellow: 1, green: 1, blue: 1, red: 1 } },
    ],
  },
];

export const COLOR_DESCRIPTIONS = {
  yellow: {
    name: "Yellow",
    blurb:
      "I’m energetic, optimistic, and I love bright ideas. I enjoy bringing fun and warmth to people around me.",
    className: "bg-yellow-100 text-yellow-900 border-yellow-300",
  },
  blue: {
    name: "Blue",
    blurb:
      "I’m calm, reliable, and thoughtful. People feel safe and understood when they are with me.",
    className: "bg-blue-100 text-blue-900 border-blue-300",
  },
  red: {
    name: "Red",
    blurb:
      "I’m bold, driven, and full of passion. I love challenges and moving fast toward goals.",
    className: "bg-red-100 text-red-900 border-red-300",
  },
  green: {
    name: "Green",
    blurb:
      "I’m kind, balanced, and grounded. Harmony matters to me—for myself and for people I care about.",
    className: "bg-green-100 text-green-900 border-green-300",
  },
};
