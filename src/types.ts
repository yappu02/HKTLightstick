export type Language = 'KR' | 'JP' | 'EN';

export interface Member {
  id: string;
  name: {
    KR: string;
    JP: string;
    EN: string;
  };
  team: 'H' | 'KIV' | 'Trainee';
  colors: [string, string]; // Pair of colors for dual lightsticks
  image: string; // Placeholder profile image URL
  graduationDate?: string; // YYYY-MM-DD
  isCustom?: boolean;
}

export interface Translation {
  title: string;
  all: string;
  teamH: string;
  teamKIV: string;
  trainee: string;
  instruction: string;
  helpModal: {
    title: string;
    paragraphs: string[];
  };
  selectLanguage: string;
}
