export interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  duration: number; // in seconds
}

export interface Schedule {
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  activeDays: number[]; // 0 = Sunday, 1 = Monday, etc.
}

export interface Playlist {
  id: string;
  name: string;
  schedule: Schedule;
  items: MediaItem[];
}

export interface KioskConfig {
  playlists: Playlist[];
  tickerText: string;
  weatherLocation: string;
  adminPassword?: string;
  mediaFit?: "contain" | "cover";
}
