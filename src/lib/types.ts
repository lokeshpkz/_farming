export interface TrackingData {
  startingCredits: number;
  successCount: number;
  failCount: number;
  todayEarned: number;
  remaining: number;
  lastReset: Date;
}

export interface AuthData {
  username: string;
  email: string;
  passwordHash: string; // Storing hash instead of plain password
  cookie: string;
  xsrfToken: string;
  farmingStarted: boolean;
}

export interface User {
  id: string;
  auth: AuthData;
  tracking: TrackingData;
  createdAt: Date;
}
