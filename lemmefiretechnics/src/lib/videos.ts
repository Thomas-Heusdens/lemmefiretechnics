import manifest from '../data/videos.json';

// Web versions of the videos in media/videos (scripts/optimize-videos.mjs).
export type VideoInfo = { w: number; h: number; duration: number; poster: string };
const videos = manifest as Record<string, VideoInfo>;

export const videoInfo = (url: string): VideoInfo | undefined => videos[url];

/** "0:34" */
export const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** ISO 8601 duration for schema.org: "PT34S". */
export const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${s % 60}S`;
