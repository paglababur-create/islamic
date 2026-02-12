export interface Leader {
  id: number;
  name: string;
  position: string;
  image: string;
  bio: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  LEADERSHIP = 'LEADERSHIP',
  CONTACT = 'CONTACT',
  MEMBERSHIP = 'MEMBERSHIP'
}