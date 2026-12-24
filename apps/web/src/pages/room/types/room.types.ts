export interface IRoomParticipant {
  name: string;
  color: string;
}

export type RoomGridMode = 'grid' | 'carousel';

export interface IRoomGridRows {
  mode: Extract<RoomGridMode, 'grid'>;
  columns: number;
  rows: readonly (readonly IRoomParticipant[])[];
}

export interface IRoomGridSlides {
  mode: Extract<RoomGridMode, 'carousel'>;
  columns: number;
  slides: readonly (readonly IRoomParticipant[])[];
}

export type RoomGridModel = IRoomGridRows | IRoomGridSlides;
