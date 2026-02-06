
export type AppState = 'HOME' | 'WRITING' | 'SEALING' | 'WAITING' | 'OPENING';

export type Mood = 'Grateful' | 'Melancholy' | 'Hopeful' | 'Uncertain' | 'Peaceful' | 'Radiant';

export interface Capsule {
  id: string;
  createdAt: number;
  openDate: number;
  content: string;
  mood?: Mood;
  isSealed: boolean;
  isOpened: boolean;
}

export interface Prompt {
  id: number;
  text: string;
}

export const PROMPTS: Prompt[] = [
  { id: 1, text: "What do you hope you’ve learned by the time you read this?" },
  { id: 2, text: "What do you want to remember about this exact moment?" },
  { id: 3, text: "What are you most afraid of right now?" },
  { id: 4, text: "Who are the people you couldn't live without today?" },
  { id: 5, text: "What is one thing you want to forgive your future self for?" }
];

export const MOODS: Mood[] = ['Radiant', 'Hopeful', 'Peaceful', 'Grateful', 'Uncertain', 'Melancholy'];
