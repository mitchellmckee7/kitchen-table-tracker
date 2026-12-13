export interface Deck {
  id: number;
  name: string;
  image: string;
  color: string;
  decklist: string;
  description: string;
}

export type CreateDeckPayload = Omit<Deck, 'id'>;