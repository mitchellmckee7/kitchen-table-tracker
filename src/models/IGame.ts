export interface Game {
  id: number;
  metagameId: number;
  winner: number;
  seat1: string;
  seat2: string;
  seat3: string;
  seat4: string;
  seatOrder: boolean;
  calendar: string;
  minutes: number;
}

export type CreateGamePayload = Omit<Game, 'id'>;