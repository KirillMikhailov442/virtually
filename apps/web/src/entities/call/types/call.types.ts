export interface ICallCreateRequest {
  name: string;
  dateIso: string;
  from: string;
  to: string;
  record: boolean;
}

export interface ILobbyParticipant {
  name: string;
}

export interface ICallLobby {
  id: string;
  name: string;
  dateIso: string;
  from: string;
  to: string;
  participants: readonly ILobbyParticipant[];
  inCallCount: number;
  hasPassword: boolean;
}

export interface ICallRecord {
  id: string;
  name: string;
  dateIso: string;
  from: string;
  to: string;
  durationLabel: string;
  participants: string[];
}
