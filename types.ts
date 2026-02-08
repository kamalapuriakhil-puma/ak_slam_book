
export interface SlamEntry {
  id: string;
  timestamp: number;
  name: string;
  nickname: string;
  birthday: string;
  hobby: string;
  favFood: string;
  favMovie: string;
  bestMemory: string;
  secret: string;
  message: string;
  aiVibe?: string;
  aiTitle?: string;
}

export enum ViewMode {
  HOME = 'HOME',
  FILL = 'FILL',
  BROWSE = 'BROWSE'
}
