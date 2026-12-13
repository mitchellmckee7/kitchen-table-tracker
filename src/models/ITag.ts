export interface Tag {
  id: number;
  game: number;
  name: string;
}

export type CreateTagPayload = Omit<Tag, 'id'>;