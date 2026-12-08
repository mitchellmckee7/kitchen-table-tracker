export interface Metagame {
  id: number;
  name: string;
  image: string;
  color: string;
  description: string;
}

export type CreateMetagamePayload = Omit<Metagame, 'id'>;