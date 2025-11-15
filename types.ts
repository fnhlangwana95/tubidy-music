
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  url: string;
  artwork: string;
  file?: File;
  rating?: number;
}

export interface Playlist {
  id:string;
  name: string;
  songIds: string[];
}

export interface Album {
  name: string;
  artist: string;
  artwork: string;
  songs: Song[];
}

export interface Artist {
  name: string;
  songs: Song[];
  albums: Album[];
}

export type ViewType = 'songs' | 'albums' | 'artists' | 'playlists' | 'settings' | 'equalizer' | 'lyrics';

export interface EqualizerPreset {
  name: string;
  values: number[]; // For 5 bands
}

export interface Theme {
  name: string;
  className: string;
  backgroundImage?: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
  };
}

export interface LyricLine {
  time: number; // in seconds. -1 if not timed.
  text: string;
}