export interface IUseSessionSignOutResult {
  signOut: () => Promise<void>;
  isPending: boolean;
}

export interface IUseSignOutAllSessionsResult {
  signOutAll: () => Promise<void>;
  isPending: boolean;
}
