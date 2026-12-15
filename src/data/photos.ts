// Typed view of photos.json, the manifest the upload script writes.
import manifest from './photos.json';

export interface Photo {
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
  trip: string;
}

export interface Trip {
  name: string;
  photos: Photo[];
}

export const photos: Photo[] = manifest;

/** Photos grouped by trip, newest trip first, oldest photo first within a trip. */
export function tripsByDate(list: Photo[] = photos): Trip[] {
  const sorted = [...list].sort((a, b) => a.takenAt.localeCompare(b.takenAt));
  const trips = new Map<string, Photo[]>();
  for (const p of sorted) trips.set(p.trip, [...(trips.get(p.trip) ?? []), p]);
  return [...trips]
    .map(([name, photos]) => ({ name, photos }))
    .sort((a, b) => b.photos[0].takenAt.localeCompare(a.photos[0].takenAt));
}
