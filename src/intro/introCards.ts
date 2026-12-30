export interface IntroCard {
  name: string
  rule: string
  /** Card centre as [x, y] percentages of the viewport. */
  wide: [number, number]
  narrow: [number, number]
  tilt: number
}

/** Example opportunities, each with its own rules, from the pitch deck. */
export const INTRO_CARDS: IntroCard[] = [
  { name: 'AI Hackathon', rule: 'Team of 4', wide: [15, 17], narrow: [29, 8], tilt: -8 },
  { name: 'Cybersecurity CTF', rule: 'Roster lock', wide: [38, 12], narrow: [70, 12], tilt: 6 },
  { name: 'UI/UX Designathon', rule: 'Portfolio required', wide: [63, 18], narrow: [31, 23], tilt: -4 },
  { name: 'Research collaboration', rule: 'Semester-long', wide: [86, 14], narrow: [72, 26], tilt: 9 },
  { name: 'Innovation challenge', rule: 'Organisation only', wide: [24, 42], narrow: [28, 37], tilt: 12 },
  { name: 'Data science contest', rule: 'Solo allowed', wide: [47, 38], narrow: [69, 41], tilt: -10 },
  { name: 'Robotics challenge', rule: 'Team of 6', wide: [71, 46], narrow: [31, 52], tilt: 5 },
  { name: 'Ideathon', rule: '48 hours', wide: [89, 50], narrow: [72, 56], tilt: -7 },
  { name: 'Game jam', rule: 'Team of 3', wide: [13, 75], narrow: [29, 66], tilt: 4 },
  { name: 'Case competition', rule: 'Students only', wide: [36, 72], narrow: [70, 70], tilt: -6 },
  { name: 'Open-source sprint', rule: 'Remote', wide: [60, 78], narrow: [30, 80], tilt: 10 },
  { name: 'Your opportunity', rule: 'Any rules', wide: [84, 81], narrow: [71, 84], tilt: -3 },
]
