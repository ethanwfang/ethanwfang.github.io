// Typed view of photos.json, the manifest the upload script writes.
import manifest from './photos.json';

export interface Photo {
  /** Fixed number from 0 to 999, shown as "Log 042" in story mode. */
  log: number;
  title: string;
  /** Full-size image URL (local path or R2 URL). */
  src: string;
  /** Small image for the grid. */
  thumb: string;
  alt: string;
  /** Pixel size of `src`; the thumbnail keeps the same aspect ratio. */
  width: number;
  height: number;
  /** ISO date, YYYY-MM-DD. */
  takenAt: string;
  place: string;
  /** Plain text; a blank line starts a new paragraph. */
  story: string;
}

export interface Album {
  /** URL hash for the album, e.g. "japan-spring-2025". */
  id: string;
  place: string;
  season: string;
  year: number;
  photos: Photo[];
}

/** Albums newest first, photos oldest first within an album. */
export const albums: Album[] = manifest.albums
  .map((a) => ({ ...a, photos: [...a.photos].sort((x, y) => x.takenAt.localeCompare(y.takenAt)) }))
  .sort((a, b) => b.photos[0].takenAt.localeCompare(a.photos[0].takenAt));
